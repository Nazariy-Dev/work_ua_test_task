import clsx from 'clsx'

import { Icon } from '../icon'
import { pageRange } from './page-range'

type PaginationProps = {
  page: number
  pages: number
  onPageChange: (page: number) => void
}

const item =
  'grid size-11 cursor-pointer place-items-center rounded-md text-body hover:bg-surface focus-visible:outline-2 focus-visible:outline-brand disabled:cursor-default disabled:opacity-40 disabled:hover:bg-transparent'

export function Pagination({ page, pages, onPageChange }: PaginationProps) {
  return (
    <nav aria-label="Сторінки">
      <ul className="flex flex-wrap items-center justify-center gap-2">
        <li>
          <button
            type="button"
            aria-label="Попередня сторінка"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
            className={item}
          >
            <Icon name="arrow-left" />
          </button>
        </li>
        {pageRange(page, pages).map((number, index) =>
          number === null ? (
            <li key={`gap-${index}`} aria-hidden className="grid size-11 place-items-center">
              …
            </li>
          ) : (
            <li key={number}>
              <button
                type="button"
                aria-current={number === page ? 'page' : undefined}
                onClick={() => onPageChange(number)}
                className={clsx(item, number === page && 'border-2 border-ink bg-surface')}
              >
                {number}
              </button>
            </li>
          ),
        )}
        <li>
          <button
            type="button"
            aria-label="Наступна сторінка"
            disabled={page >= pages}
            onClick={() => onPageChange(page + 1)}
            className={item}
          >
            <Icon name="arrow-right" />
          </button>
        </li>
      </ul>
    </nav>
  )
}
