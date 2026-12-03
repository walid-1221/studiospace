import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

import { auth } from "@/lib/auth"
import { AUTH_COOKIE_NAME, verifyAuthToken } from "@/lib/jwt"

export async function proxy(request: NextRequest) {
  const session = await auth.api.getSession({ headers: request.headers })
  const token = request.cookies.get(AUTH_COOKIE_NAME)?.value
  const payload = token ? await verifyAuthToken(token) : null

  if (!session && !payload) {
    const signInUrl = new URL("/signin", request.url)
    signInUrl.searchParams.set(
      "redirect",
      `${request.nextUrl.pathname}${request.nextUrl.search}`
    )
    return NextResponse.redirect(signInUrl)
  }

  const requestHeaders = new Headers(request.headers)
  if (payload?.sub) {
    requestHeaders.set("x-user-id", payload.sub)
  }

  return NextResponse.next({ request: { headers: requestHeaders } })
}

export const config = {
  matcher: [
    "/profile/:path*",
    "/my-workspace/:path*",
    "/my-booking/:path*",
    "/add-workspace/:path*",
    "/workspace/:path+",
  ],
}
