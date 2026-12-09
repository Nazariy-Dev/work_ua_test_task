import { describe, expect, it } from 'vitest'

import { formatFullDate, formatRelativeDate } from './format-date'

// Noon in Kyiv (UTC+2 in December).
const now = new Date('2026-12-09T10:00:00Z')

describe('formatRelativeDate', () => {
  it('counts hours within the last day', () => {
    expect(formatRelativeDate('2026-12-09T05:00:00Z', now)).toBe('5 годин тому')
  })

  it('keeps hours for yesterday evening less than 24 hours ago', () => {
    expect(formatRelativeDate('2026-12-08T21:00:00Z', now)).toBe('13 годин тому')
  })

  it('says "вчора" for the previous Kyiv calendar day, even when it is still the 7th in UTC', () => {
    expect(formatRelativeDate('2026-12-07T23:30:00Z', now)).toBe('вчора')
  })

  it('spells "дні" with a Cyrillic і, fixing the date-fns locale typo', () => {
    const text = formatRelativeDate('2026-12-07T08:00:00Z', now)
    expect(text).toBe('2 дні тому')
    expect(text).not.toMatch(/[a-z]/i)
  })

  it('uses the many-form for larger counts', () => {
    expect(formatRelativeDate('2026-11-20T08:00:00Z', now)).toBe('19 днів тому')
  })
})

describe('formatFullDate', () => {
  it('uses the Kyiv date, not UTC, for late-evening publications', () => {
    expect(formatFullDate('2026-12-07T22:30:00Z')).toBe('8 грудня 2026')
  })
})
