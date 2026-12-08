import { apiFetch } from '@/shared/api'

export function setFavorite(vacancyId: number, isFavorite: boolean) {
  return apiFetch<void>(`/favorites/${vacancyId}`, { method: isFavorite ? 'POST' : 'DELETE' })
}
