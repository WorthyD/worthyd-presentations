import { configs } from '@slidev/client'

export const variants = ['default', 'jbh', 'skillup', 'revunit'] as const
export type Variant = (typeof variants)[number]

const isVariant = (v: unknown): v is Variant => variants.includes(v as Variant)

/** `?theme=jbh` in the URL wins over `themeConfig.variant` in the deck's frontmatter. */
function resolveVariant(): Variant {
  const fromUrl = new URLSearchParams(window.location.search).get('theme')?.toLowerCase()
  if (isVariant(fromUrl)) return fromUrl
  const fromDeck = configs.themeConfig?.variant
  return isVariant(fromDeck) ? fromDeck : 'default'
}

export const variant = resolveVariant()
