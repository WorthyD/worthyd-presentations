import type { NavOperations, ShortcutOptions } from '@slidev/types'
import { useNav } from '@slidev/client'
import { defineShortcutsSetup } from '@slidev/types'

/** Press S for the speaker view in a popup, as in reveal.js. */
export default defineShortcutsSetup((_nav: NavOperations, base: ShortcutOptions[]) => {
  const { currentSlideNo, isPresenter } = useNav()
  return [
    ...base,
    {
      name: 'speaker_view',
      key: 's',
      fn: () => {
        if (isPresenter.value) return
        const { pathname, search } = window.location
        window.open(`${pathname}${search}#/presenter/${currentSlideNo.value}`, 'slidev-presenter', 'width=1100,height=700')
      },
    },
  ]
})
