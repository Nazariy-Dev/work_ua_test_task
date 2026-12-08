import { apiFetch } from '@/shared/api'

import type { VacancyListParams } from '../model/list-params'
import type { Vacancy, VacancyPage } from '../model/types'

export function getVacancies(params: VacancyListParams, signal?: AbortSignal) {
  return apiFetch<VacancyPage>('/vacancies', {
    params: {
      q: params.q.trim(),
      city: params.city,
      salaryFrom: params.salaryFrom,
      remote: params.remote ? 1 : null,
      page: params.page,
    },
    signal,
  })
}

export function getVacancy(id: number, signal?: AbortSignal) {
  return apiFetch<Vacancy>(`/vacancies/${id}`, { signal })
}
