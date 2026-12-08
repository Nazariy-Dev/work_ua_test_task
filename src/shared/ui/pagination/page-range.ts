const MAX_PLAIN_PAGES = 7

/** Page numbers to render; `null` marks a gap between non-adjacent pages. */
export function pageRange(page: number, pages: number): (number | null)[] {
  if (pages <= MAX_PLAIN_PAGES) return Array.from({ length: pages }, (_, index) => index + 1)

  const current = Math.min(Math.max(page, 1), pages)
  const from = Math.min(Math.max(current - 1, 2), pages - 3)
  const to = Math.max(Math.min(current + 1, pages - 1), 4)
  const middle = Array.from({ length: to - from + 1 }, (_, index) => from + index)

  return [1, ...(from > 2 ? [null] : []), ...middle, ...(to < pages - 1 ? [null] : []), pages]
}
