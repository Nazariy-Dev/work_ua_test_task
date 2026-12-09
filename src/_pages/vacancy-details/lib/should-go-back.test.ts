import type { MouseEvent } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { shouldGoBack } from './should-go-back'

const click = (modifiers: Partial<MouseEvent> = {}) =>
  ({ metaKey: false, ctrlKey: false, shiftKey: false, altKey: false, ...modifiers }) as MouseEvent

afterEach(() => vi.unstubAllGlobals())

describe('shouldGoBack', () => {
  it('goes back when the previous page is on this site', () => {
    vi.stubGlobal('navigation', { canGoBack: true })
    expect(shouldGoBack(click())).toBe(true)
  })

  it('follows the link when the previous page is another site, so users are not sent away', () => {
    vi.stubGlobal('navigation', { canGoBack: false })
    expect(shouldGoBack(click())).toBe(false)
  })

  it('follows the link in browsers without the Navigation API', () => {
    vi.stubGlobal('navigation', undefined)
    expect(shouldGoBack(click())).toBe(false)
  })

  it('leaves modifier clicks to the browser, so "open in new tab" still works', () => {
    vi.stubGlobal('navigation', { canGoBack: true })
    expect(shouldGoBack(click({ metaKey: true }))).toBe(false)
    expect(shouldGoBack(click({ ctrlKey: true }))).toBe(false)
  })
})
