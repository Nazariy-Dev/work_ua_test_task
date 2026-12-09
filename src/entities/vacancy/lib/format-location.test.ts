import { describe, expect, it } from 'vitest'

import { formatLocation } from './format-location'

const kyiv = { id: 1, name: 'Київ' }

describe('formatLocation', () => {
  it('joins city and remote', () => {
    expect(formatLocation({ city: kyiv, remote: true })).toBe('Київ · Віддалено')
  })

  it('shows remote alone for vacancies without a city', () => {
    expect(formatLocation({ city: null, remote: true })).toBe('Віддалено')
  })

  it('returns null when there is nothing to show, so the card hides the row', () => {
    expect(formatLocation({ city: null, remote: false })).toBeNull()
  })
})
