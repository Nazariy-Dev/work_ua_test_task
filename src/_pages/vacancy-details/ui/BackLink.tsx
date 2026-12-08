'use client'

import { useListHref } from '@/entities/vacancy'
import { Icon } from '@/shared/ui/icon'
import { Link } from '@/shared/ui/link'

export function BackLink() {
  const href = useListHref()

  return (
    <Link
      href={href}
      className="flex w-fit items-center gap-1.5 text-label font-semibold text-brand transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-brand"
    >
      <Icon name="arrow-left" size={20} className="text-ink" />
      До списку вакансій
    </Link>
  )
}
