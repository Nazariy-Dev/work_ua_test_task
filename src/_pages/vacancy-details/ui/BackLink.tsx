'use client'

import { useRouter } from 'next/navigation'

import { routes } from '@/shared/config'
import { Icon } from '@/shared/ui/icon'
import { Link } from '@/shared/ui/link'

import { shouldGoBack } from '../lib/should-go-back'

export function BackLink() {
  const router = useRouter()

  return (
    <Link
      href={routes.vacancies}
      onClick={(event) => {
        if (!shouldGoBack(event)) return
        // The previous entry keeps the list's URL params, scroll and cached data.
        event.preventDefault()
        router.back()
      }}
      className="flex w-fit items-center gap-1.5 text-label font-semibold text-brand transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-brand"
    >
      <Icon name="arrow-left" size={20} className="text-ink" />
      До списку вакансій
    </Link>
  )
}
