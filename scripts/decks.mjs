import { spawn } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

export const root = resolve(fileURLToPath(import.meta.url), '../..')
export const decks = JSON.parse(readFileSync(join(root, 'decks/decks.json'), 'utf8'))

export function getDeck(slug) {
  const deck = decks.find(d => d.slug === slug)
  if (deck) return deck
  console.error(`${slug ? `Unknown deck "${slug}".` : 'Which deck?'} Available decks:`)
  for (const d of decks) console.error(`  ${d.slug.padEnd(28)} ${d.title}`)
  process.exit(1)
}

/** Runs the Slidev CLI and resolves with its exit code. */
export function slidev(args, options = {}) {
  const cli = join(root, 'node_modules/@slidev/cli/bin/slidev.mjs')
  return new Promise((done) => {
    const child = spawn(process.execPath, [cli, ...args], { cwd: root, stdio: 'inherit', ...options })
    child.on('close', code => done(code ?? 1))
  })
}
