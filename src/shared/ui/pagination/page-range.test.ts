import { describe, expect, it } from 'vitest'

import { pageRange } from './page-range'

describe('pageRange', () => {
  it('lists every page when they fit', () => {
    expect(pageRange(1, 4)).toEqual([1, 2, 3, 4])
    expect(pageRange(4, 7)).toEqual([1, 2, 3, 4, 5, 6, 7])
  })

  it('keeps the first and last page reachable from the middle', () => {
    expect(pageRange(10, 20)).toEqual([1, null, 9, 10, 11, null, 20])
  })

  it('keeps the same number of items near the edges, so the control does not jump in width', () => {
    expect(pageRange(1, 20)).toEqual([1, 2, 3, 4, null, 20])
    expect(pageRange(3, 20)).toEqual([1, 2, 3, 4, null, 20])
    expect(pageRange(20, 20)).toEqual([1, null, 17, 18, 19, 20])
  })

  it('clamps an out-of-range page from the URL', () => {
    expect(pageRange(99, 20)).toEqual(pageRange(20, 20))
  })
})
