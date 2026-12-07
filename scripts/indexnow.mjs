// Tells Bing (and the other IndexNow engines) which pages changed, after a publish.
// Usage: node scripts/indexnow.mjs            -> every <loc> in dist/sitemap.xml
//        node scripts/indexnow.mjs URL [URL…]  -> only those pages
// The key file (public/<key>.txt, holding the key) proves the site is ours; it is public by design.
import { readFileSync, readdirSync } from 'node:fs'
const key = readdirSync('public').map((f) => f.match(/^([0-9a-f]{32})\.txt$/)).find(Boolean)?.[1]
if (!key) throw new Error('No IndexNow key file in public/')
const urls = process.argv.length > 2 ? process.argv.slice(2)
  : [...readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: 'stoari.com', key, keyLocation: `https://stoari.com/${key}.txt`, urlList: urls }),
})
console.log(`IndexNow: ${urls.length} pages, answer ${res.status} ${res.statusText}`)
if (res.status >= 400) process.exit(1)
