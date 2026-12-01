import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

import { auth } from "@/lib/auth"

function isProtectedPath(pathname: string) {
  return (
    pathname === "/add-workspace" ||
    pathname.startsWith("/add-workspace/") ||
    pathname === "/my-workspace" ||
    pathname.startsWith("/my-workspace/") ||
    pathname === "/profile" ||
    pathname.startsWith("/profile/") ||
    (pathname.startsWith("/workspace/") && pathname !== "/workspace/")
  )
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (!isProtectedPath(pathname)) {
    return NextResponse.next()
  }

  const session = await auth.api.getSession({ headers: request.headers })

  if (session) {
    return NextResponse.next()
  }

  const signInUrl = new URL("/signin", request.url)
  signInUrl.searchParams.set("redirect", pathname)
  return NextResponse.redirect(signInUrl)
}

export const config = {
  matcher: [
    "/add-workspace/:path*",
    "/my-workspace/:path*",
    "/profile/:path*",
    "/workspace/:path+",
  ],
}
