import type { Metadata } from 'next'

import { routes } from '@/shared/config'
import { Link } from '@/shared/ui/link'

export const metadata: Metadata = {
  title: 'Сторінку не знайдено',
}

export function NotFoundPage() {
  return (
    <main className="mx-auto flex w-full max-w-320 flex-col items-center gap-4 px-4 py-24 text-center">
      <h1 className="text-h1 font-semibold">Сторінку не знайдено</h1>
      <p className="text-muted">Можливо, вакансію видалили або посилання містить помилку.</p>
      <Link href={routes.vacancies} className="text-label font-semibold text-brand hover:underline">
        До списку вакансій
      </Link>
    </main>
  )
}
