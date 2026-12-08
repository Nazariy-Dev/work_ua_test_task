import type { City } from '@/entities/city/@x/vacancy'

export type Salary = {
  from?: number
  to?: number
}

export type Vacancy = {
  id: number
  title: string
  company: {
    name: string
    logo: string | null
  }
  city: City | null
  salary: Salary | null
  remote: boolean
  tags: string[]
  /** Plain text, paragraphs separated by `\n`. */
  description: string
  publishedAt: string
  isHot: boolean
  isClosed: boolean
  isFavorite: boolean
}

export type VacancyPage = {
  items: Vacancy[]
  total: number
  page: number
  pages: number
}
