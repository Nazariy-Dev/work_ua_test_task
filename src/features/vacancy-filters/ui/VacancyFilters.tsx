'use client'

import { useQuery } from '@tanstack/react-query'
import clsx from 'clsx'

import { cityQueries } from '@/entities/city'
import { Icon } from '@/shared/ui/icon'

import { useFilterForm } from '../model/filter-form'

const control =
  'flex h-11 items-center gap-2 rounded-md border border-line bg-surface px-3 text-body focus-within:outline-2 focus-within:outline-brand'

export function VacancyFilters() {
  const form = useFilterForm()
  const { data: cities = [] } = useQuery(cityQueries.list())

  return (
    <form
      role="search"
      onSubmit={form.submit}
      className="flex flex-col gap-4 lg:flex-row lg:items-center"
    >
      <label className={clsx(control, 'lg:flex-1')}>
        <Icon name="search" className="text-muted" />
        <input
          type="search"
          aria-label="Посада або компанія"
          placeholder="Посада або компанія"
          value={form.q}
          onChange={(event) => form.setQ(event.target.value)}
          className="min-w-0 flex-1 outline-none placeholder:text-muted"
        />
      </label>

      <label className={clsx(control, 'relative lg:w-50')}>
        <select
          aria-label="Місто"
          value={form.city ?? ''}
          onChange={(event) => form.setCity(event.target.value ? Number(event.target.value) : null)}
          className="absolute inset-0 cursor-pointer appearance-none rounded-md bg-transparent px-3 outline-none"
        >
          <option value="">Усі міста</option>
          {cities.map((city) => (
            <option key={city.id} value={city.id}>
              {city.name}
            </option>
          ))}
        </select>
        <Icon name="chevron-down" className="pointer-events-none ml-auto" />
      </label>

      <label className={clsx(control, 'lg:w-50')}>
        <input
          inputMode="numeric"
          aria-label="Зарплата від"
          placeholder="Зарплата від"
          value={form.salaryFrom}
          onChange={(event) => form.setSalaryFrom(event.target.value)}
          className="min-w-0 flex-1 outline-none placeholder:text-muted"
        />
      </label>

      <div className="flex flex-col gap-3.75 lg:flex-row lg:items-center">
        <label className="flex cursor-pointer items-center gap-2 text-body">
          <input
            type="checkbox"
            checked={form.remote}
            onChange={(event) => form.setRemote(event.target.checked)}
            className="peer sr-only"
          />
          <span className="grid size-5 place-items-center rounded-sm border border-line bg-surface peer-checked:border-accent peer-checked:bg-accent peer-focus-visible:outline-2 peer-focus-visible:outline-brand after:hidden after:h-2.5 after:w-1.5 after:-translate-y-px after:rotate-45 after:border-r-2 after:border-b-2 after:border-white peer-checked:after:block" />
          Віддалено
        </label>
        <button
          type="submit"
          className="h-11 cursor-pointer rounded-md bg-accent px-6 text-body font-semibold text-white hover:bg-accent/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          Знайти
        </button>
      </div>
    </form>
  )
}
