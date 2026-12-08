import { queryOptions } from '@tanstack/react-query'

import type { VacancyListParams } from '../model/list-params'
import { getVacancies, getVacancy } from './vacancy-api'

export const vacancyQueries = {
  all: () => ['vacancies'] as const,
  lists: () => [...vacancyQueries.all(), 'list'] as const,
  list: (params: VacancyListParams) =>
    queryOptions({
      queryKey: [...vacancyQueries.lists(), params],
      queryFn: ({ signal }) => getVacancies(params, signal),
    }),
  details: () => [...vacancyQueries.all(), 'detail'] as const,
  detail: (id: number) =>
    queryOptions({
      queryKey: [...vacancyQueries.details(), id],
      queryFn: ({ signal }) => getVacancy(id, signal),
    }),
}
