import type { Vacancy } from '../model/types'

export function formatLocation({ city, remote }: Pick<Vacancy, 'city' | 'remote'>): string | null {
  const parts = [city?.name, remote ? 'Віддалено' : null].filter(Boolean)
  return parts.length > 0 ? parts.join(' · ') : null
}
