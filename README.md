# Presentations

My talks, built with [Slidev](https://sli.dev/).

```bash
pnpm install
pnpm dev providers      # present or edit one deck, with live reload
pnpm build              # build every deck, the home page and the book list into dist/
pnpm preview            # serve dist/ at http://localhost:4173
```

Run `pnpm dev` without a name to list the decks.

## Layout

| Path | What it is |
| --- | --- |
| `decks/decks.json` | The list of decks: URL, entry file and home page text |
| `decks/<name>/slides.md` | One talk. Its images go in `public/` next to it |
| `decks/book-review/data/books.json` | Books used by both book talks and the book list page |
| `decks/starter/` | The stock Slidev demo, kept as a syntax reference. Not published |
| `theme/` | Shared look, logos, `<AboutMe />`, `<SkillUpLogo />` and shortcuts |
| `_Archive/`, `_archive_2/` | The old reveal.js sites |

## Adding a talk

1. Create `decks/my-talk/slides.md`:

   ```md
   ---
   theme: ../../theme
   title: My Talk
   themeConfig:
     variant: jbh
   ---

   ## My Talk
   ```

2. Add it to `decks/decks.json`. `"unlisted": true` builds it but hides it from the home page; `"draft": true` skips it in the build.

## Theme

`variant` is one of `default`, `jbh`, `skillup` or `revunit`. Add `?theme=skillup` to a deck's URL to override it.

When code doesn't fit, use `zoom: 0.9` or `class: wrap-code` in that slide's frontmatter. For diagrams, use ` ```mermaid {scale: 0.7} `.

## Keys

`S` speaker view, `O` overview, `G` go to slide, `←` `→` step, `↑` `↓` skip a whole slide.

## Export to PDF

```bash
pnpm add -D playwright-chromium
pnpm run export providers
```
