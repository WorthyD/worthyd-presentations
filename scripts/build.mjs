// Builds decks into dist/<slug>/, plus the home page and book list.
// node scripts/build.mjs [slug ...]   (no slugs = every deck that isn't a draft)
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { decks, getDeck, root, slidev } from './decks.mjs'

const dist = join(root, 'dist')
const slugs = process.argv.slice(2)
const targets = slugs.length ? slugs.map(getDeck) : decks.filter(d => !d.draft)

if (!slugs.length) rmSync(dist, { recursive: true, force: true })

// Two at a time: each build is a full Vite run
const queue = [...targets]
async function worker() {
  for (let deck = queue.shift(); deck; deck = queue.shift()) {
    rmSync(join(dist, deck.slug), { recursive: true, force: true })
    console.log(`Building ${deck.slug}…`)
    const code = await slidev(
      ['build', join(root, 'decks', deck.entry), '--base', `/${deck.slug}/`, '--out', join(dist, deck.slug)],
      { stdio: ['ignore', 'ignore', 'inherit'] },
    )
    if (code) throw new Error(`${deck.slug} failed to build. Run it alone to see why: npm run dev ${deck.slug}`)
  }
}
await Promise.all([worker(), worker()])

const esc = s => String(s).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`)
const link = (href, text) => (href ? ` <a href="${esc(href)}" target="_blank" rel="noopener">${text}</a>` : '')
const page = (title, body) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<style>
body { max-width: 720px; margin: 24px auto; padding: 0 16px; font-family: Helvetica, Arial, sans-serif; line-height: 1.5; }
h1, h2 { color: #0b4f6c; line-height: 1.2; }
a { color: #007dba; }
li { margin: 10px 0; }
</style>
</head>
<body>
${body}
</body>
</html>
`

const listed = decks.filter(d => !d.draft && !d.unlisted)
mkdirSync(join(dist, 'book-list'), { recursive: true })
writeFileSync(join(dist, 'index.html'), page('Presentations', `<h1>Presentations</h1>
<ul>
${listed.map(d => `<li><a href="/${d.slug}/">${esc(d.title)}</a> - ${esc(d.description)}</li>`).join('\n')}
<li><a href="/book-list/">Book list</a> - Every book from the book talks</li>
</ul>`))

const library = JSON.parse(readFileSync(join(root, 'decks/book-review/data/books.json'), 'utf8'))
writeFileSync(join(dist, 'book-list/index.html'), page('Book list', Object.values(library).map(({ heading, groups }) => `<h2>${esc(heading)}</h2>
<ul>
${Object.values(groups).flat().map(b => `<li>${esc(b.title)}${b.author ? ` - ${esc(b.author)}` : ''}${link(b.amazon, 'Book')}${link(b.audible, 'Audio')}</li>`).join('\n')}
</ul>`).join('\n')))

console.log(`Done: ${targets.length} deck(s), home page and book list in dist/`)
