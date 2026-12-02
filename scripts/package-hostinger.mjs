import { readFile, readdir, mkdir, rm, access } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'
import { resolve } from 'node:path'

// Full films are kept out of main. Refuse an incomplete portfolio bundle.
const filmsSource = await readFile('src/films.ts', 'utf8')
const ids = [...filmsSource.matchAll(/\{ id: '([^']+)'/g)].map((match) => match[1])
for (const id of ids) {
  for (const suffix of ['.mp4', '-preview.mp4', '.webp']) {
    await access(`dist/films/${id}${suffix}`)
  }
}
// GitHub Pages contains 15-second excerpts, despite the full-film catalogue.
// Presence alone must never qualify those excerpts as integral films.
const excerpts = process.argv.includes('--preview-excerpts')
if (!excerpts) execFileSync(process.execPath, ['scripts/check-film-durations.mjs'], { stdio: 'inherit' })
const assets = await readdir('dist/assets')
const bundle = (await Promise.all(assets.filter((file) => file.endsWith('.js'))
  .map((file) => readFile(`dist/assets/${file}`, 'utf8')))).join('\n')
if (!bundle.includes('/api/enquiry.php')) throw new Error('Run npm run build:hostinger first')
await access('dist/api/enquiry.php')
await access('dist/api/mail-transport.php')
await access('dist/api/vendor/autoload.php')
await access('dist/api/.htaccess')
await access('dist/.htaccess')
// The home page media is rebuilt locally (python3 scripts/make-montage.py and
// scripts/upscale-cards.py) and kept out of git, so a machine without it
// would ship an empty hero and blank work cards.
const cards = ['02', '03', '04', '05'].flatMap((n) =>
  ['wide', 'tall'].flatMap((shape) => [`card-${n}-${shape}.mp4`, `card-${n}-${shape}.webp`]),
)
for (const file of [
  'hero-montage.mp4', 'hero-montage-landscape.mp4', 'hero-montage-portrait.mp4',
  'hero-montage-poster.jpg', 'hero-montage-poster-portrait.jpg', 'about-loop.mp4', 'about-poster.jpg',
  'svc-social.webp', ...cards,
]) {
  await access(`dist/v2/${file}`)
}
await mkdir('dist-hostinger', { recursive: true })
const archive = resolve('dist-hostinger/stoari-hostinger.zip')
await rm(archive, { force: true })
execFileSync('zip', ['-qr', archive, '.'], { cwd: 'dist' })
console.log(`Hostinger bundle ready: ${archive} (${ids.length} ${excerpts ? 'preview excerpts' : 'verified full films'})`)
