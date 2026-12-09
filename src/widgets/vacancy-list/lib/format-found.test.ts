import { describe, expect, it } from 'vitest'

import { formatFound } from './format-found'

describe('formatFound', () => {
  it.each([
    [1, 'Знайдено 1 вакансію'],
    [21, 'Знайдено 21 вакансію'],
    [2, 'Знайдено 2 вакансії'],
    [24, 'Знайдено 24 вакансії'],
    [5, 'Знайдено 5 вакансій'],
    [11, 'Знайдено 11 вакансій'],
    [40, 'Знайдено 40 вакансій'],
    [0, 'Знайдено 0 вакансій'],
  ])('agrees the noun with %i in Ukrainian', (total, text) => {
    expect(formatFound(total)).toBe(text)
  })
})
