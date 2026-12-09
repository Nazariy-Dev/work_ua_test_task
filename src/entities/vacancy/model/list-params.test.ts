import { createSerializer } from 'nuqs/server'
import { describe, expect, it } from 'vitest'

import { loadVacancyListParams, vacancyListParams } from './list-params'

const serialize = createSerializer(vacancyListParams)

describe('vacancyListParams', () => {
  it('defaults to the first page of an unfiltered list', () => {
    expect(loadVacancyListParams({})).toEqual({
      q: '',
      city: null,
      salaryFrom: null,
      remote: false,
      page: 1,
    })
  })

  it('reads a shared URL back into the same filters', () => {
    const params = { q: 'react', city: 3, salaryFrom: 20000, remote: true, page: 2 }
    const url = serialize(params)

    expect(url).toBe('?q=react&city=3&salaryFrom=20000&remote=1&page=2')
    expect(loadVacancyListParams(Object.fromEntries(new URLSearchParams(url)))).toEqual(params)
  })

  it('writes remote as "1" and drops it when off, because the API only understands remote=1', () => {
    expect(serialize({ remote: true })).toBe('?remote=1')
    expect(serialize({ remote: false })).toBe('')
  })

  it('ignores invalid values instead of sending them to the API (which answers 422)', () => {
    expect(
      loadVacancyListParams({ city: 'abc', salaryFrom: '-5', page: '0', remote: 'true' }),
    ).toMatchObject({ city: null, salaryFrom: null, page: 1, remote: false })
  })
})
