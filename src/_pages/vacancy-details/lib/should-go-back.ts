import type { MouseEvent } from 'react'

// Navigation API isn't in TypeScript's DOM lib yet. canGoBack is true only when the previous entry is on this site.
type WindowWithNavigation = Window & { navigation?: { canGoBack: boolean } }

/** Whether a click should go back in history instead of following the link (plain click, previous page is ours). */
export function shouldGoBack(event: MouseEvent) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false
  return (window as WindowWithNavigation).navigation?.canGoBack ?? false
}
