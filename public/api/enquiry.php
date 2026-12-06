<?php
declare(strict_types=1);
ini_set('display_errors', '0');

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header_remove('X-Powered-By');

function respond(int $status, bool $ok): never
{
    http_response_code($status);
    echo json_encode(['ok' => $ok]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405, false);
}
if ((int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > 65536) {
    respond(413, false);
}
if (isset($_SERVER['HTTP_ORIGIN']) && !in_array($_SERVER['HTTP_ORIGIN'], [
    'https://stoari.com', 'https://www.stoari.com',
], true)) {
    respond(403, false);
}
if (!str_starts_with($_SERVER['CONTENT_TYPE'] ?? '', 'application/x-www-form-urlencoded')) {
    respond(415, false);
}

// A filled honeypot must never trigger an email.
if (!empty($_POST['bot-field'])) {
    respond(200, true);
}
$fields = [];
foreach (['name' => 120, 'email' => 254, 'company' => 120, 'object' => 2000, 'when' => 120, 'service' => 120] as $key => $limit) {
    $value = $_POST[$key] ?? '';
    // Bytes first: a request with no Content-Length gets past the size check
    // above, and counting characters in megabytes of text costs memory.
    if (!is_string($value) || strlen($value) > $limit * 4 || !preg_match('//u', $value)) {
        respond(422, false);
    }
    // Only the description may run over several lines; a line break anywhere
    // else could fake a field in the email body.
    if ($key !== 'object' && strpbrk($value, "\r\n") !== false) {
        respond(422, false);
    }
    // Browser maxlength counts UTF-16 units, including two for emoji.
    $units = 0;
    preg_match_all('/./us', $value, $characters);
    foreach ($characters[0] as $character) {
        $units += strlen($character) === 4 ? 2 : 1;
    }
    if ($units > $limit) respond(422, false);
    $fields[$key] = trim($value);
}
if ($fields['name'] === '' || $fields['object'] === ''
    || !filter_var($fields['email'], FILTER_VALIDATE_EMAIL)
    || strpbrk($fields['email'], "\r\n") !== false) {
    respond(422, false);
}

// Private, short-lived counters contain no enquiry text. The lock keeps
// concurrent requests from getting around the limit. Proxy headers are ignored.
// true = within the limit (and counted), false = over it, null = storage failed.
function withinLimit(string $name, int $limit, int $window): ?bool
{
    $path = sys_get_temp_dir() . '/stoari-enquiry-' . $name;
    $counter = fopen($path, 'c+');
    if ($counter === false || !flock($counter, LOCK_EX)) {
        return null;
    }
    $saved = json_decode(stream_get_contents($counter), true);
    $now = time();
    $start = is_array($saved) ? (int) ($saved['start'] ?? 0) : 0;
    $count = $now - $start < $window ? (int) ($saved['count'] ?? 0) : 0;
    $result = false;
    if ($count < $limit) {
        $state = json_encode(['start' => $count === 0 ? $now : $start, 'count' => $count + 1]);
        rewind($counter);
        $result = ftruncate($counter, 0) && fwrite($counter, $state) === strlen($state) && fflush($counter) ? true : null;
    }
    flock($counter, LOCK_UN);
    fclose($counter);
    return $result;
}

// New counter files are private from the moment they exist.
umask(0077);
// Five per address in ten minutes, and forty an hour from everyone together:
// rotating addresses must not be able to flood the studio's inbox.
foreach ([[hash('sha256', $_SERVER['REMOTE_ADDR'] ?? 'unknown'), 5, 600], ['global', 40, 3600]] as [$name, $limit, $window]) {
    $allowed = withinLimit($name, $limit, $window);
    if ($allowed === null) {
        respond(503, false);
    }
    if ($allowed === false) {
        header('Retry-After: ' . $window);
        respond(429, false);
    }
}

$message = "New enquiry from stoari.com\n\n"
    . "Name: {$fields['name']}\n"
    . "Email: {$fields['email']}\n"
    . "Company: {$fields['company']}\n"
    . "Selected service: {$fields['service']}\n"
    . "Property / project: {$fields['object']}\n"
    . "When: {$fields['when']}\n";

// Domain-aligned SMTP authentication is required for deliverability.
// Reply-To remains the validated visitor, never the transport sender.
require_once __DIR__ . '/mail-transport.php';
$accepted = sendStoariEnquiry($fields['email'], $message);
if (!$accepted) {
    error_log('STOARI enquiry: mail transport did not accept the message');
    respond(503, false);
}
respond(200, true);
