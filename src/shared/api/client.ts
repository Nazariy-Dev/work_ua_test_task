import { env } from '@/shared/config'

export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

type QueryParams = Record<string, string | number | null | undefined>

type RequestOptions = {
  method?: 'GET' | 'POST' | 'DELETE'
  params?: QueryParams
  signal?: AbortSignal
}

export async function apiFetch<T>(
  path: string,
  { method = 'GET', params, signal }: RequestOptions = {},
): Promise<T> {
  const url = new URL(`${env.baseUrl}${path}`)
  for (const [key, value] of Object.entries(params ?? {})) {
    if (value !== null && value !== undefined && value !== '') {
      url.searchParams.set(key, String(value))
    }
  }

  const response = await fetch(url, { method, signal, headers: { Accept: 'application/json' } })
  if (!response.ok) {
    throw new ApiError(response.status, `${method} ${path} failed with ${response.status}`)
  }
  if (response.status === 204) {
    return undefined as T
  }
  return response.json() as Promise<T>
}
