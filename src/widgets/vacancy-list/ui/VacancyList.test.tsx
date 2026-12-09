import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import { NuqsTestingAdapter, type UrlUpdateEvent } from 'nuqs/adapters/testing'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { vacancyQueries, type VacancyListParams } from '@/entities/vacancy'

import { VacancyList } from './VacancyList'

vi.hoisted(() => {
  process.env.NEXT_PUBLIC_BASE_URL = 'https://api.test'
})

const params: VacancyListParams = { q: '', city: null, salaryFrom: null, remote: false, page: 99 }

afterEach(() => vi.unstubAllGlobals())

describe('VacancyList', () => {
  it('sends a URL past the last page to the last page instead of showing "nothing found"', async () => {
    const queryClient = new QueryClient({ defaultOptions: { queries: { staleTime: Infinity } } })
    queryClient.setQueryData(vacancyQueries.list(params).queryKey, {
      items: [],
      total: 37,
      page: 99,
      pages: 4,
    })
    vi.stubGlobal(
      'fetch',
      vi.fn(() => new Promise(() => {})),
    )
    const onUrlUpdate = vi.fn<(event: UrlUpdateEvent) => void>()

    render(
      <QueryClientProvider client={queryClient}>
        <NuqsTestingAdapter searchParams="?page=99" onUrlUpdate={onUrlUpdate}>
          <VacancyList />
        </NuqsTestingAdapter>
      </QueryClientProvider>,
    )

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
})
