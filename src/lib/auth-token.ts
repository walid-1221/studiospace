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
      const response = await fetch("/api/auth/jwt", {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      })

      if (!response.ok) {
        return null
      }

      const data = (await response.json()) as { token?: string }
      if (!data.token) {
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

export async function clearAuthTokenCookie() {
  clearAuthToken()

  try {
    await fetch("/api/auth/jwt", {
      method: "DELETE",
      credentials: "include",
    })
  } catch {
    // ignore network errors while signing out
  }
}

function withAuthHeader(init: RequestInit, token: string | null) {
  const headers = new Headers(init.headers)

  if (token) {
    headers.set("Authorization", `Bearer ${token}`)
  }

  return headers
}

export async function authFetch(
  input: RequestInfo | URL,
  init: RequestInit = {}
) {
  const token = await getAuthToken()

  let response = await fetch(input, {
    ...init,
    headers: withAuthHeader(init, token),
    credentials: init.credentials ?? "include",
  })

  if (response.status === 401) {
    const freshToken = await getAuthToken(true)

    if (freshToken && freshToken !== token) {
      response = await fetch(input, {
        ...init,
        headers: withAuthHeader(init, freshToken),
        credentials: init.credentials ?? "include",
      })
    }
  }

  return response
}
