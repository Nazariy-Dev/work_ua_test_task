'use client'

import { useSuspenseQuery } from '@tanstack/react-query'

import { VacancyDetails, vacancyQueries } from '@/entities/vacancy'
import { FavoriteToggle } from '@/features/toggle-favorite'

export function VacancyDetailsView({ id }: { id: number }) {
  const { data: vacancy } = useSuspenseQuery(vacancyQueries.detail(id))

  return (
    <VacancyDetails
      vacancy={vacancy}
      favoriteSlot={
        <FavoriteToggle
          vacancyId={vacancy.id}
          isFavorite={vacancy.isFavorite}
          className="w-full md:w-auto"
        />
      }
    />
  )
}
