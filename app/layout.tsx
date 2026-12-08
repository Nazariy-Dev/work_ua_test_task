import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import { Providers } from '@/_app/providers'
import '@/_app/styles/globals.css'

export const metadata: Metadata = {
  title: {
    template: '%s | Вакансії',
    default: 'Вакансії',
  },
  description: 'Пошук вакансій',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="uk" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
