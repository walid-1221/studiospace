import { md5 } from "@noble/hashes/legacy.js"

const DEFAULT_AVATAR = "/images/default-avatar.svg"

function toHex(bytes: Uint8Array) {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("")
}

export function getInitials(name?: string | null, email?: string | null) {
  const source = name?.trim() || email?.trim() || "User"
  const parts = source.split(/\s+/).filter(Boolean)

  if (parts.length === 0) {
    return "U"
  }

  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase()
  }

  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

export function getGravatarUrl(email: string, size = 256) {
  const normalized = email.trim().toLowerCase()
  const hash = toHex(md5(new TextEncoder().encode(normalized)))
  return `https://www.gravatar.com/avatar/${hash}?s=${size}&d=404`
}

export function getAvatarSrc({
  image,
  email,
  size = 256,
}: {
  image?: string | null
  email?: string | null
  size?: number
}) {
  const customImage = image?.trim()
  if (customImage) {
    return customImage
  }

  const mail = email?.trim()
  if (mail) {
    return getGravatarUrl(mail, size)
  }

  return DEFAULT_AVATAR
}
