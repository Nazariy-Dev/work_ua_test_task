import { describe, expect, it } from 'vitest'

import { formatSalary } from './format-salary'

// uk-UA groups thousands with a no-break space, so amounts never wrap mid-number.
const nbsp = ' '

describe('formatSalary', () => {
  it('shows a range when both bounds are known', () => {
    expect(formatSalary({ from: 25000, to: 35000 })).toBe(`25${nbsp}000 – 35${nbsp}000 грн`)
  })

  it('says "від" for an open upper bound, so a minimum is not read as a fixed salary', () => {
    expect(formatSalary({ from: 20000 })).toBe(`від 20${nbsp}000 грн`)
  })

  it('says "до" for an open lower bound', () => {
    expect(formatSalary({ to: 15000 })).toBe(`до 15${nbsp}000 грн`)
  })

  it('keeps a zero bound instead of treating it as missing', () => {
    expect(formatSalary({ from: 0, to: 5000 })).toBe(`0 – 5${nbsp}000 грн`)
  })

  it('returns null without a salary, so the card hides the row', () => {
    expect(formatSalary(null)).toBeNull()
    expect(formatSalary({})).toBeNull()
  })
})
