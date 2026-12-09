import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { fireEvent, render, screen } from '@testing-library/react'
import { NuqsTestingAdapter, type UrlUpdateEvent } from 'nuqs/adapters/testing'
import { describe, expect, it, vi } from 'vitest'

import { cityQueries } from '@/entities/city'

import { VacancyFilters } from './VacancyFilters'

vi.hoisted(() => {
  process.env.NEXT_PUBLIC_BASE_URL = 'https://api.test'
})

function setup(searchParams: string) {
  const queryClient = new QueryClient()
  queryClient.setQueryData(cityQueries.list().queryKey, [{ id: 1, name: 'Київ' }])
  const onUrlUpdate = vi.fn<(event: UrlUpdateEvent) => void>()
  render(
    <QueryClientProvider client={queryClient}>
      <NuqsTestingAdapter searchParams={searchParams} onUrlUpdate={onUrlUpdate} hasMemory>
        <VacancyFilters />
      </NuqsTestingAdapter>
    </QueryClientProvider>,
  )
  return { lastUrl: () => onUrlUpdate.mock.lastCall?.[0].queryString }
}

describe('VacancyFilters', () => {
  it('applies typed search only on submit and returns to the first page', async () => {
    const { lastUrl } = setup('?page=3')

    fireEvent.change(screen.getByLabelText('Посада або компанія'), {
      target: { value: '  react ' },
    })
    expect(lastUrl()).toBeUndefined()

    fireEvent.click(screen.getByRole('button', { name: 'Знайти' }))
    await vi.waitFor(() => expect(lastUrl()).toBe('?q=react'))
  })

  it('keeps unsubmitted text when another filter changes', async () => {
    const { lastUrl } = setup('')

    fireEvent.change(screen.getByLabelText('Зарплата від'), { target: { value: '20 000' } })
    fireEvent.change(screen.getByLabelText('Місто'), { target: { value: '1' } })

    await vi.waitFor(() => expect(lastUrl()).toBe('?salaryFrom=20000&city=1'))
  })

  it('drops a city that is not in the list instead of filtering by it invisibly', async () => {
    const { lastUrl } = setup('?q=react&city=999&page=2')

    await vi.waitFor(() => expect(lastUrl()).toBe('?q=react'))
    expect(screen.getByLabelText('Місто')).toHaveValue('')
  })
})
