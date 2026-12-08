import NextLink from 'next/link'
import type { ComponentProps } from 'react'

import { LinkProgress } from './LinkProgress'

/** `next/link` that shows a progress bar at the top of the page while its navigation is pending. */
export function Link({ children, ...props }: ComponentProps<typeof NextLink>) {
  return (
    <NextLink {...props}>
      {children}
      <LinkProgress />
    </NextLink>
  )
}
