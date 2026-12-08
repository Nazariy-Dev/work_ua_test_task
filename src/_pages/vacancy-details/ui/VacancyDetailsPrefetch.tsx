import { dehydrate, HydrationBoundary } from '@tanstack/react-query'

import { vacancyQueries } from '@/entities/vacancy'
import { makeQueryClient } from '@/shared/api'

import { loadVacancy } from '../api/load-vacancy'
import { VacancyDetailsView } from './VacancyDetailsView'

export async function VacancyDetailsPrefetch({ rawId }: { rawId: string }) {
  const vacancy = await loadVacancy(rawId)
  const queryClient = makeQueryClient()
  queryClient.setQueryData(vacancyQueries.detail(vacancy.id).queryKey, vacancy)

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <VacancyDetailsView id={vacancy.id} />
    </HydrationBoundary>
  )
}
