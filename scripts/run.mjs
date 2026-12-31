// node scripts/run.mjs <dev|export> <deck> [...slidev options]
import { join } from 'node:path'
import { getDeck, root, slidev } from './decks.mjs'

const [command, slug, ...rest] = process.argv.slice(2)
const deck = getDeck(slug)
const entry = join(root, 'decks', deck.entry)

process.exitCode = await slidev(
  command === 'export'
    ? ['export', entry, '--output', join(root, 'exports', deck.slug), ...rest]
    : [entry, '--open', ...rest],
)
