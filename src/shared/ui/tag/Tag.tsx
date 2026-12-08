import type { ReactNode } from 'react'

export function Tag({ children }: { children: ReactNode }) {
  return <li className="rounded-full bg-page px-2 py-1 text-sm">{children}</li>
}
