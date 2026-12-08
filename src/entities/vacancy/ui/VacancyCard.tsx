import clsx from 'clsx'
import type { ReactNode } from 'react'

import { routes } from '@/shared/config'
import { Icon } from '@/shared/ui/icon'
import { Link } from '@/shared/ui/link'
import { Tag } from '@/shared/ui/tag'

import { formatRelativeDate } from '../lib/format-date'
import { formatLocation } from '../lib/format-location'
import { formatSalary } from '../lib/format-salary'
import type { Vacancy } from '../model/types'
import { CompanyLogo } from './CompanyLogo'
import { VacancyBadges } from './VacancyBadges'

type VacancyCardProps = {
  vacancy: Vacancy
  favoriteSlot?: ReactNode
}

export function VacancyCard({ vacancy, favoriteSlot }: VacancyCardProps) {
  const { id, title, company, tags, publishedAt, isHot, isClosed } = vacancy
  const location = formatLocation(vacancy)
  const salary = formatSalary(vacancy.salary)

  return (
    <article className="relative grid grid-cols-[auto_1fr_auto] gap-3 rounded-2xl border border-line bg-surface py-4 pr-3 pl-4 transition-shadow has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-brand has-[a:hover]:shadow-card-hover md:gap-x-4 md:gap-y-2 md:rounded-xl md:py-5 md:pr-4 md:pl-6">
      <div className="md:row-span-3">
        <CompanyLogo name={company.name} logo={company.logo} variant="card" dimmed={isClosed} />
      </div>

      <div className="flex min-w-0 flex-col gap-0.5">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <h2
            className={clsx(
              'text-body-tight font-semibold md:text-h4',
              isClosed ? 'text-muted' : 'text-brand',
            )}
          >
            <Link
              href={routes.vacancy(id)}
              className="outline-none after:absolute after:inset-0 after:rounded-[inherit]"
            >
              {title}
            </Link>
          </h2>
          <VacancyBadges isHot={isHot} isClosed={isClosed} className="hidden text-badge md:flex" />
        </div>
        <p className="text-sm text-muted">{company.name}</p>
      </div>

      <div className="relative z-10 justify-self-end">{favoriteSlot}</div>

      <VacancyBadges
        isHot={isHot}
        isClosed={isClosed}
        className="col-span-full text-badge md:hidden"
      />

      {(location || salary) && (
        <div className="col-span-full flex flex-col gap-3 md:col-span-1 md:col-start-2 md:flex-row md:items-center md:gap-5">
          {location && (
            <p className="flex items-center gap-1 text-sm">
              <Icon name="map-pin" size={16} />
              {location}
            </p>
          )}
          {salary && <p className="text-value font-semibold">{salary}</p>}
        </div>
      )}

      {tags.length > 0 && (
        <ul className="col-span-full flex flex-wrap gap-2 md:col-span-1 md:col-start-2">
          {tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </ul>
      )}

      <time
        dateTime={publishedAt}
        suppressHydrationWarning
        className="col-span-full text-xs text-subtle md:col-span-1 md:col-start-3 md:row-start-3 md:self-end md:text-right"
      >
        {formatRelativeDate(publishedAt)}
      </time>
    </article>
  )
}
