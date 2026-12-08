import { QueryClient, environmentManager } from '@tanstack/react-query'

import { ApiError } from './client'

const MAX_RETRIES = 2

export function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // Above zero so data prefetched on the server isn't refetched right after hydration.
        staleTime: 60 * 1000,
        // Client errors (404, 422) won't change on retry.
        retry: (failureCount, error) =>
          !(error instanceof ApiError && error.status < 500) && failureCount < MAX_RETRIES,
      },
    },
  })
}

let browserQueryClient: QueryClient | undefined

export function getQueryClient() {
  if (environmentManager.isServer()) return makeQueryClient()
  browserQueryClient ??= makeQueryClient()
  return browserQueryClient
}
