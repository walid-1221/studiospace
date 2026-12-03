import { SignJWT, jwtVerify } from "jose"

export const AUTH_COOKIE_NAME = "studiospace_token"
export const JWT_ISSUER = "studiospace"
export const JWT_AUDIENCE = "studiospace-api"
export const JWT_EXPIRES_IN = "7d"

export type AuthTokenPayload = {
  sub: string
  email: string
  name: string
}

function getSecretKey() {
  const secret = process.env.JWT_SECRET

  if (!secret) {
    throw new Error("JWT_SECRET is not set. Add it to your .env file.")
  }

  return new TextEncoder().encode(secret)
}

export async function signAuthToken(payload: AuthTokenPayload) {
  return new SignJWT({ email: payload.email, name: payload.name })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(payload.sub)
    .setIssuer(JWT_ISSUER)
    .setAudience(JWT_AUDIENCE)
    .setIssuedAt()
    .setExpirationTime(JWT_EXPIRES_IN)
    .sign(getSecretKey())
}

export async function verifyAuthToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, getSecretKey(), {
      issuer: JWT_ISSUER,
      audience: JWT_AUDIENCE,
    })

    if (!payload.sub) {
      return null
    }

    return payload as AuthTokenPayload & { exp?: number }
  } catch {
    return null
  }
}
