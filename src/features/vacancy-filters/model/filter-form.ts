import { useEffect, useState, type FormEvent } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useQueryStates } from 'nuqs'

import { cityQueries } from '@/entities/city'
import { vacancyListParams, type VacancyListParams } from '@/entities/vacancy'

type Filters = Omit<VacancyListParams, 'page'>

// Local draft for typed fields; resets whenever the URL value changes (back/forward, reset links).
function useDraft(source: string) {
  const [draft, setDraft] = useState(source)
  const [prevSource, setPrevSource] = useState(source)
  if (source !== prevSource) {
    setPrevSource(source)
    setDraft(source)
  }
  return [draft, setDraft] as const
}

export function useFilterForm() {
  const [params, setParams] = useQueryStates(vacancyListParams, { history: 'push' })
  const [q, setQ] = useDraft(params.q)
  const [salaryFrom, setSalaryFrom] = useDraft(params.salaryFrom?.toString() ?? '')
  const { data: cities } = useQuery(cityQueries.list())

  // An id missing from the list would filter results while the select shows "all cities".
  const isUnknownCity =
    cities !== undefined && params.city !== null && !cities.some(({ id }) => id === params.city)
  useEffect(() => {
    if (isUnknownCity) setParams({ city: null, page: null }, { history: 'replace' })
  }, [isUnknownCity, setParams])

  // Text drafts are applied together with any other change, so nothing typed is silently dropped.
  const apply = (patch: Partial<Filters> = {}) =>
    setParams({
      q: q.trim(),
      salaryFrom: salaryFrom ? Number(salaryFrom) : null,
      ...patch,
      page: null,
    })

  return {
    cities: cities ?? [],
    q,
    setQ,
    salaryFrom,
    setSalaryFrom: (value: string) => setSalaryFrom(value.replace(/\D/g, '')),
    city: params.city,
    setCity: (city: number | null) => apply({ city }),
    remote: params.remote,
    setRemote: (remote: boolean) => apply({ remote }),
    submit: (event: FormEvent) => {
      event.preventDefault()
      apply()
    },
  }
}
