import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { fireEvent, render, screen } from '@testing-library/react'
import { NuqsTestingAdapter, type UrlUpdateEvent } from 'nuqs/adapters/testing'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import {
  vacancyQueries,
  type Vacancy,
  type VacancyListParams,
  type VacancyPage,
} from '@/entities/vacancy'

import { VacancyList } from './VacancyList'

vi.hoisted(() => {
  process.env.NEXT_PUBLIC_BASE_URL = 'https://api.test'
})

const vacancy: Vacancy = {
  id: 7,
  title: 'Frontend',
  company: { name: 'Acme', logo: null },
  city: null,
  salary: null,
  remote: true,
  tags: [],
  description: '',
  publishedAt: '2026-12-01T00:00:00Z',
  isHot: false,
  isClosed: false,
  isFavorite: false,
}

function setup(searchParams: string, page: number, data: VacancyPage) {
  const params: VacancyListParams = { q: '', city: null, salaryFrom: null, remote: false, page }
  const queryClient = new QueryClient({ defaultOptions: { queries: { staleTime: Infinity } } })
  queryClient.setQueryData(vacancyQueries.list(params).queryKey, data)
  const onUrlUpdate = vi.fn<(event: UrlUpdateEvent) => void>()

  render(
    <QueryClientProvider client={queryClient}>
      <NuqsTestingAdapter searchParams={searchParams} onUrlUpdate={onUrlUpdate}>
        <VacancyList />
      </NuqsTestingAdapter>
    </QueryClientProvider>,
  )
  return { onUrlUpdate }
}

beforeEach(() => {
  vi.stubGlobal(
    'fetch',
    vi.fn(() => new Promise(() => {})),
  )
})

afterEach(() => vi.unstubAllGlobals())

describe('VacancyList', () => {
  it('sends a URL past the last page to the last page instead of showing "nothing found"', async () => {
    const { onUrlUpdate } = setup('?page=99', 99, { items: [], total: 37, page: 99, pages: 4 })

    expect(screen.queryByText('За вашим запитом нічого не знайдено')).toBeNull()
    await vi.waitFor(() =>
      expect(onUrlUpdate).toHaveBeenCalledWith(
        expect.objectContaining({
          queryString: '?page=4',
          options: expect.objectContaining({ history: 'replace' }),
        }),
      ),
    )
  })

  // The previous page stays visible while the next loads, but its items no longer receive
  // optimistic updates, so a click there would look lost.
  it('disables saving on the previous page while the next one loads', async () => {
    setup('', 1, { items: [vacancy], total: 20, page: 1, pages: 2 })
    const heart = screen.getByRole('button', { name: 'Зберегти вакансію Frontend' })
    expect(heart).toBeEnabled()

    fireEvent.click(screen.getByRole('button', { name: '2' }))

    await vi.waitFor(() => expect(heart).toBeDisabled())
  })
})
