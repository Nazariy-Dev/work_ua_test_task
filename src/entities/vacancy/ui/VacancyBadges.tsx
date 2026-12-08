import clsx from 'clsx'

import type { Vacancy } from '../model/types'

type VacancyBadgesProps = Pick<Vacancy, 'isHot' | 'isClosed'> & {
  className?: string
}

export function VacancyBadges({ isHot, isClosed, className }: VacancyBadgesProps) {
  if (!isHot && !isClosed) return null

  return (
    <div className={clsx('flex flex-wrap gap-2', className)}>
      {isHot && <span className="rounded-full bg-hot-soft px-2.5 py-0.5 text-hot">Гаряча</span>}
      {isClosed && (
        <span className="rounded-full bg-divider px-2.5 py-0.5 text-closed">Вакансію закрито</span>
      )}
    </div>
  )
}
