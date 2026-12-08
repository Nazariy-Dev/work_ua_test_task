import type { Metadata } from 'next'
import type { SearchParams } from 'nuqs/server'

import { loadVacancyListParams } from '@/entities/vacancy'

import { VacancyListPrefetch } from './VacancyListPrefetch'

export const metadata: Metadata = {
  title: 'Вакансії',
}

type VacanciesPageProps = {
  searchParams: Promise<SearchParams>
}

export async function VacanciesPage({ searchParams }: VacanciesPageProps) {
  const params = loadVacancyListParams(await searchParams)

  return (
    <main className="mx-auto w-full max-w-320 px-4 py-6 md:p-10">
      <VacancyListPrefetch params={params} />
    </main>
  )
}
