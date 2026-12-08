'use client'

import { useSyncExternalStore } from 'react'

import { routes } from '@/shared/config'

import { serializeVacancyListParams, type VacancyListParams } from './list-params'

const STORAGE_KEY = 'vacancies:last-list-search'

export function rememberListSearch(params: VacancyListParams) {
  sessionStorage.setItem(STORAGE_KEY, serializeVacancyListParams(params))
}

const subscribe = () => () => {}

export function useListHref() {
  const search = useSyncExternalStore(
    subscribe,
    () => sessionStorage.getItem(STORAGE_KEY) ?? '',
    () => '',
  )
  return `${routes.vacancies}${search}`
}
