import { dehydrate, HydrationBoundary, noop } from '@tanstack/react-query'

import { cityQueries } from '@/entities/city'
import { vacancyQueries, type VacancyListParams } from '@/entities/vacancy'
import { makeQueryClient } from '@/shared/api'
import { VacancyList } from '@/widgets/vacancy-list'

export async function VacancyListPrefetch({ params }: { params: VacancyListParams }) {
  const queryClient = makeQueryClient()
  await Promise.all([
    queryClient.query(vacancyQueries.list(params)).catch(noop),
    queryClient.query(cityQueries.list()).catch(noop),
  ])

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <VacancyList />
    </HydrationBoundary>
  )
}
