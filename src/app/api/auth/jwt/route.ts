import { NextResponse } from "next/server"

import { auth } from "@/lib/auth"

const AUTH_COOKIE_NAME = "studiospace_token"
const DEFAULT_MAX_AGE_SECONDS = 15 * 60

function getTokenMaxAge(token: string) {
  try {
    const payload = JSON.parse(
      Buffer.from(token.split(".")[1] ?? "", "base64url").toString()
    ) as { exp?: number }

    if (typeof payload.exp === "number") {
      return Math.max(0, payload.exp - Math.floor(Date.now() / 1000))
    }
  } catch {
    // fall back to the default max age
  }

  return DEFAULT_MAX_AGE_SECONDS
}

function cookieOptions(maxAge: number) {
  const isProduction = process.env.NODE_ENV === "production"

  return {
    httpOnly: true,
    sameSite: isProduction ? ("none" as const) : ("lax" as const),
    secure: isProduction,
    path: "/",
    maxAge,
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

  const { token } = await auth.api.getToken({ headers: request.headers })

  if (!token) {
    return NextResponse.json(
      { message: "Unable to issue token" },
      { status: 401 }
    )
  }

  const response = NextResponse.json({ token })
  response.cookies.set(
    AUTH_COOKIE_NAME,
    token,
    cookieOptions(getTokenMaxAge(token))
  )
  return response
}

export async function DELETE() {
  const response = NextResponse.json({ success: true })
  response.cookies.set(AUTH_COOKIE_NAME, "", {
    ...cookieOptions(0),
    maxAge: 0,
  })
  return response
}
