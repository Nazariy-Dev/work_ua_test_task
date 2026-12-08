import type { ReactNode } from 'react'

import { Icon } from '@/shared/ui/icon'
import { Tag } from '@/shared/ui/tag'

import { formatFullDate } from '../lib/format-date'
import { formatLocation } from '../lib/format-location'
import { formatSalary } from '../lib/format-salary'
import type { Vacancy } from '../model/types'
import { CompanyLogo } from './CompanyLogo'
import { VacancyBadges } from './VacancyBadges'

type VacancyDetailsProps = {
  vacancy: Vacancy
  favoriteSlot?: ReactNode
}

export function VacancyDetails({ vacancy, favoriteSlot }: VacancyDetailsProps) {
  const { title, company, tags, description, publishedAt, isHot, isClosed } = vacancy
  const location = formatLocation(vacancy)
  const salary = formatSalary(vacancy.salary)
  const paragraphs = description.split('\n').filter((paragraph) => paragraph.trim())

  return (
    <article className="flex flex-col gap-5 rounded-2xl border border-line bg-surface p-5 md:gap-6 md:rounded-xl md:p-8">
      <header className="flex flex-col gap-4 md:flex-row md:items-start md:gap-5">
        <div className="flex flex-1 gap-4">
          <CompanyLogo
            name={company.name}
            logo={company.logo}
            variant="details"
            dimmed={isClosed}
          />
          <div className="flex min-w-0 flex-col gap-1.5">
            <h1 className="text-h2 font-semibold md:text-h1">{title}</h1>
            <p className="text-value text-muted md:text-body-tight">{company.name}</p>
            <VacancyBadges isHot={isHot} isClosed={isClosed} className="text-badge leading-5" />
          </div>
        </div>
        {favoriteSlot}
      </header>

      <hr className="border-divider" />

      <dl className="flex flex-col gap-4 md:flex-row md:gap-12">
        {location && (
          <div className="flex flex-col gap-0.5">
            <dt className="text-caption text-muted">Місто</dt>
            <dd className="flex items-center gap-1 text-value font-semibold">
              <Icon name="map-pin" size={16} />
              {location}
            </dd>
          </div>
        )}
        {salary && (
          <div className="flex flex-col gap-0.5">
            <dt className="text-caption text-muted">Зарплата</dt>
            <dd className="text-value font-semibold">{salary}</dd>
          </div>
        )}
        <div className="flex flex-col gap-0.5">
          <dt className="text-caption text-muted">Опубліковано</dt>
          <dd className="text-value font-semibold">
            <time dateTime={publishedAt}>{formatFullDate(publishedAt)}</time>
          </dd>
        </div>
      </dl>

      {tags.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </ul>
      )}

      <hr className="border-divider" />

      <section className="flex max-w-190 flex-col gap-3">
        <h2 className="text-h3 font-semibold">Опис вакансії</h2>
        {paragraphs.map((paragraph, index) => (
          <p key={index} className="text-body-relaxed">
            {paragraph}
          </p>
        ))}
      </section>
    </article>
  )
}
