'use client'

import { useLinkStatus } from 'next/link'

export function LinkProgress() {
  const { pending } = useLinkStatus()
  if (!pending) return null

  return (
    <span
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-0.75 origin-left animate-progress bg-brand"
    />
  )
}
