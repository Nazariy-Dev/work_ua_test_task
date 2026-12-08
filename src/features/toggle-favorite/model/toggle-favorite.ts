import { useMutation, type QueryClient } from '@tanstack/react-query'

import { vacancyQueries, type VacancyPage } from '@/entities/vacancy'

import { setFavorite } from '../api/favorite-api'

const mutationKey = ['toggle-favorite']

function patchFavorite(queryClient: QueryClient, vacancyId: number, isFavorite: boolean) {
  queryClient.setQueriesData<VacancyPage>({ queryKey: vacancyQueries.lists() }, (page) =>
    page
      ? {
          ...page,
          items: page.items.map((vacancy) =>
            vacancy.id === vacancyId ? { ...vacancy, isFavorite } : vacancy,
          ),
        }
      : page,
  )
  queryClient.setQueryData(vacancyQueries.detail(vacancyId).queryKey, (vacancy) =>
    vacancy ? { ...vacancy, isFavorite } : vacancy,
  )
}

export function useToggleFavorite(vacancyId: number) {
  return useMutation({
    mutationKey,
    // Toggles of one vacancy run in order, so a quick double click can't land as DELETE before POST.
    scope: { id: `favorite-${vacancyId}` },
    mutationFn: (isFavorite: boolean) => setFavorite(vacancyId, isFavorite),
    onMutate: async (isFavorite, { client }) => {
      await client.cancelQueries({ queryKey: vacancyQueries.all() })
      patchFavorite(client, vacancyId, isFavorite)
    },
    onError: (_error, isFavorite, _result, { client }) => {
      patchFavorite(client, vacancyId, !isFavorite)
    },
    onSettled: (_data, _error, _variables, _result, { client }) => {
      // Refetching while other toggles are in flight would overwrite their optimistic state.
      if (client.isMutating({ mutationKey }) === 1) {
        return client.invalidateQueries({ queryKey: vacancyQueries.all() })
      }
    },
  })
}
