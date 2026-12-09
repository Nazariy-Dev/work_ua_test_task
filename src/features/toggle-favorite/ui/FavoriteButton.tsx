'use client'

import clsx from 'clsx'

import { Icon } from '@/shared/ui/icon'

import { useToggleFavorite } from '../model/toggle-favorite'

type FavoriteButtonProps = {
  vacancyId: number
  vacancyTitle: string
  isFavorite: boolean
  disabled?: boolean
}

export function FavoriteButton({
  vacancyId,
  vacancyTitle,
  isFavorite,
  disabled,
}: FavoriteButtonProps) {
  const { mutate } = useToggleFavorite(vacancyId)

  return (
    <button
      type="button"
      aria-label={`Зберегти вакансію ${vacancyTitle}`}
      aria-pressed={isFavorite}
      disabled={disabled}
      onClick={() => mutate(!isFavorite)}
      className={clsx(
        'grid size-11 cursor-pointer place-items-center rounded-md hover:bg-page focus-visible:outline-2 focus-visible:outline-brand disabled:cursor-default disabled:hover:bg-transparent',
        isFavorite ? 'text-accent' : 'text-ink',
      )}
    >
      <Icon name={isFavorite ? 'heart-filled' : 'heart'} />
    </button>
  )
}
