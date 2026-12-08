const baseUrl = process.env.NEXT_PUBLIC_BASE_URL

if (!baseUrl) {
  throw new Error('NEXT_PUBLIC_BASE_URL is not set, see .env.example')
}

export const env = { baseUrl }
