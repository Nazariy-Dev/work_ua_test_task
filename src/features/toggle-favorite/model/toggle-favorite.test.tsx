import type { ReactNode } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { act, renderHook, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { vacancyQueries, type Vacancy, type VacancyPage } from '@/entities/vacancy'

import { useToggleFavorite } from './toggle-favorite'

vi.hoisted(() => {
  process.env.NEXT_PUBLIC_BASE_URL = 'https://api.test'
})

const vacancy = { id: 7, title: 'Frontend', isFavorite: false } as Vacancy
const listKey = vacancyQueries.list({
  q: '',
  city: null,
  salaryFrom: null,
  remote: false,
  page: 1,
}).queryKey
const detailKey = vacancyQueries.detail(vacancy.id).queryKey

let queryClient: QueryClient

function setup() {
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
  return renderHook(() => useToggleFavorite(vacancy.id), { wrapper })
}

function cachedFavorites() {
  return [
    queryClient.getQueryData<VacancyPage>(listKey)?.items[0].isFavorite,
    queryClient.getQueryData<Vacancy>(detailKey)?.isFavorite,
  ]
}

beforeEach(() => {
  queryClient = new QueryClient()
  queryClient.setQueryData(listKey, { items: [vacancy], total: 1, page: 1, pages: 1 })
  queryClient.setQueryData(detailKey, vacancy)
})

afterEach(() => vi.unstubAllGlobals())

describe('useToggleFavorite', () => {
  it('marks the vacancy saved in list and details before the API answers', async () => {
    let respond!: (response: Response) => void
    const fetchMock = vi.fn(() => new Promise<Response>((resolve) => (respond = resolve)))
    vi.stubGlobal('fetch', fetchMock)
    const { result } = setup()

    act(() => result.current.mutate(true))

    await waitFor(() => expect(cachedFavorites()).toEqual([true, true]))
    expect(fetchMock).toHaveBeenCalledWith(
      new URL('https://api.test/favorites/7'),
      expect.objectContaining({ method: 'POST' }),
    )

    respond(new Response(null, { status: 204 }))
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(cachedFavorites()).toEqual([true, true])
  })

  it('restores the previous state when the API rejects the change', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => new Response(null, { status: 500 })),
    )
    const { result } = setup()

    act(() => result.current.mutate(true))

    await waitFor(() => expect(result.current.isError).toBe(true))
    expect(cachedFavorites()).toEqual([false, false])
  })
})
