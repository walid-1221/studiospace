"use client"

import { useEffect } from "react"

import { authClient } from "@/lib/auth-client"
import { clearAuthToken, getAuthToken } from "@/lib/auth-token"

export function AuthTokenSync() {
  const { data: session, isPending } = authClient.useSession()
  const userId = session?.user.id

  useEffect(() => {
    if (isPending) {
      return
    }

    if (userId) {
      getAuthToken().catch(() => null)
      return
    }

    clearAuthToken()
  }, [isPending, userId])

  return null
}
