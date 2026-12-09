'use client'

import { keepPreviousData, useQuery } from '@tanstack/react-query'
import clsx from 'clsx'
import { useQueryStates } from 'nuqs'
import { useEffect } from 'react'

import { VacancyCard, vacancyListParams, vacancyQueries } from '@/entities/vacancy'
import { FavoriteButton } from '@/features/toggle-favorite'
import { VacancyFilters } from '@/features/vacancy-filters'
import { routes } from '@/shared/config'
import { Link } from '@/shared/ui/link'
import { Pagination } from '@/shared/ui/pagination'

import { formatFound } from '../lib/format-found'
import { CardSkeletons } from './CardSkeletons'

const actionClass =
  'h-11 cursor-pointer rounded-md border border-line bg-surface px-6 text-body font-semibold hover:bg-page focus-visible:outline-2 focus-visible:outline-brand'

export function VacancyList() {
  const [params, setParams] = useQueryStates(vacancyListParams, { history: 'push', scroll: true })
  const { data, isError, isPlaceholderData, refetch } = useQuery({
    ...vacancyQueries.list(params),
    placeholderData: keepPreviousData,
  })
  // A stale or hand-edited URL can point past the last page; the API then returns no items.
  const lastPage =
    data && !isPlaceholderData && data.pages > 0 && params.page > data.pages ? data.pages : null

  useEffect(() => {
    if (lastPage) setParams({ page: lastPage }, { history: 'replace' })
  }, [lastPage, setParams])

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-h1 font-semibold">{data ? formatFound(data.total) : 'Вакансії'}</h1>
      <VacancyFilters />

      {data && data.items.length > 0 ? (
        <ul
          aria-busy={isPlaceholderData}
          className={clsx(
            'flex flex-col gap-4 transition-opacity',
            isPlaceholderData && 'opacity-60',
          )}
        >
          {data.items.map((vacancy) => (
            <li key={vacancy.id}>
              <VacancyCard
                vacancy={vacancy}
                favoriteSlot={
                  // Placeholder items are a frozen copy that optimistic cache patches don't reach.
                  <FavoriteButton
                    vacancyId={vacancy.id}
                    vacancyTitle={vacancy.title}
                    isFavorite={vacancy.isFavorite}
                    disabled={isPlaceholderData}
                  />
                }
              />
            </li>
          ))}
        </ul>
      ) : data && !isPlaceholderData && !lastPage ? (
        <div className="flex flex-col items-center gap-4 py-12 text-center">
          <p className="text-h4 font-semibold">За вашим запитом нічого не знайдено</p>
          <p className="text-muted">Спробуйте змінити або скинути фільтри.</p>
          <Link href={routes.vacancies} className={clsx(actionClass, 'flex items-center')}>
            Скинути фільтри
          </Link>
        </div>
      ) : isError ? (
        <div role="alert" className="flex flex-col items-center gap-4 py-12 text-center">
          <p className="text-h4 font-semibold">Не вдалося завантажити вакансії</p>
          <button type="button" onClick={() => refetch()} className={actionClass}>
            Спробувати ще раз
          </button>
        </div>
      ) : (
        <CardSkeletons />
      )}

      {data && !lastPage && data.pages > 1 && (
        <Pagination
          page={params.page}
          pages={data.pages}
          onPageChange={(page) => setParams({ page })}
        />
      )}
    </div>
  )
}
