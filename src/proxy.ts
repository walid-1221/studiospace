import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

import { auth } from "@/lib/auth"

export async function proxy(request: NextRequest) {
  const session = await auth.api.getSession({ headers: request.headers })

  if (!session) {
    const signInUrl = new URL("/signin", request.url)
    signInUrl.searchParams.set(
      "redirect",
      `${request.nextUrl.pathname}${request.nextUrl.search}`
    )
    return NextResponse.redirect(signInUrl)
  }

  const requestHeaders = new Headers(request.headers)
  requestHeaders.set("x-user-id", session.user.id)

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
