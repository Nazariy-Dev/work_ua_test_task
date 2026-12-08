import { notFound } from 'next/navigation'
import { cache } from 'react'

import { getVacancy } from '@/entities/vacancy'
import { ApiError } from '@/shared/api'

export const loadVacancy = cache(async (rawId: string) => {
  const id = Number(rawId)
  if (!Number.isInteger(id) || id < 1) notFound()

  try {
    return await getVacancy(id)
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) notFound()
    throw error
  }
})
