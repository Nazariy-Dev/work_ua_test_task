'use client'

import clsx from 'clsx'

import { Icon } from '@/shared/ui/icon'

import { useToggleFavorite } from '../model/toggle-favorite'

type FavoriteToggleProps = {
  vacancyId: number
  isFavorite: boolean
  className?: string
}

export function FavoriteToggle({ vacancyId, isFavorite, className }: FavoriteToggleProps) {
  const { mutate } = useToggleFavorite(vacancyId)

  return (
    <button
      type="button"
      aria-pressed={isFavorite}
      onClick={() => mutate(!isFavorite)}
      className={clsx(
        'flex cursor-pointer items-center justify-center gap-2 rounded-md border py-2.5 pr-4.5 pl-4 text-label font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
        isFavorite
          ? 'border-accent bg-accent-soft text-accent'
          : 'border-line bg-surface text-ink hover:bg-page',
        className,
      )}
    >
      <Icon name={isFavorite ? 'heart-filled' : 'heart'} />
      {isFavorite ? 'Збережено' : 'Зберегти'}
    </button>
  )
}
