import { authClient } from "@/lib/auth-client"

const TOKEN_CACHE_MS = 5 * 60 * 1000

let cachedToken: string | null = null
let cachedAt = 0
let inflight: Promise<string | null> | null = null

export function clearAuthToken() {
  cachedToken = null
  cachedAt = 0
}

export async function getAuthToken(force = false) {
  if (!force && cachedToken && Date.now() - cachedAt < TOKEN_CACHE_MS) {
    return cachedToken
  }

  if (inflight) {
    return inflight
  }

  inflight = (async () => {
    try {
      const { data, error } = await authClient.$fetch<{ token: string }>(
        "/token",
        { method: "GET", credentials: "include" }
      )

      if (error || !data?.token) {
        return null
      }

      cachedToken = data.token
      cachedAt = Date.now()
      return data.token
    } catch {
      return null
    } finally {
      inflight = null
    }
  })()

  return inflight
}

export async function authFetch(
  input: RequestInfo | URL,
  init: RequestInit = {}
) {
  const token = await getAuthToken()
  const headers = new Headers(init.headers)

  if (token) {
    headers.set("Authorization", `Bearer ${token}`)
  }

  return fetch(input, { ...init, headers })
}
