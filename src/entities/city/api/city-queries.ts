import { queryOptions } from '@tanstack/react-query'

import { apiFetch } from '@/shared/api'

import type { City } from '../model/types'

export const cityQueries = {
  list: () =>
    queryOptions({
      queryKey: ['cities'],
      queryFn: ({ signal }) => apiFetch<City[]>('/cities', { signal }),
      staleTime: Infinity,
    }),
}
