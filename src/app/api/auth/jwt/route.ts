import { NextResponse } from "next/server"

import { auth } from "@/lib/auth"
import {
  AUTH_COOKIE_NAME,
  JWT_EXPIRES_IN,
  signAuthToken,
} from "@/lib/jwt"

const MAX_AGE_SECONDS = 60 * 60 * 24 * 7

function cookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE_SECONDS,
  }
}

export async function GET(request: Request) {
  const session = await auth.api.getSession({ headers: request.headers })

  if (!session) {
    return NextResponse.json(
      { message: "Authentication required" },
      { status: 401 }
    )
  }

  const token = await signAuthToken({
    sub: session.user.id,
    email: session.user.email,
    name: session.user.name,
  })

  const response = NextResponse.json({ token, expiresIn: JWT_EXPIRES_IN })
  response.cookies.set(AUTH_COOKIE_NAME, token, cookieOptions())
  return response
}

export async function DELETE() {
  const response = NextResponse.json({ success: true })
  response.cookies.set(AUTH_COOKIE_NAME, "", {
    ...cookieOptions(),
    maxAge: 0,
  })
  return response
}
