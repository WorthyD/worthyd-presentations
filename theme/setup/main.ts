import { defineAppSetup } from '@slidev/types'
import { variant } from './variant'

export default defineAppSetup(() => {
  document.documentElement.classList.add(`theme-${variant}`)
})
