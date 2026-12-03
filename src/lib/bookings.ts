import type { Workspace } from "@/lib/workspaces"

export type Booking = {
  id: string
  userId: string
  workspaceId: string
  title: string
  square: string
  workplace: string
  price: string
  image: string
  link: string
  createdAt: string
}

const STORAGE_KEY = "studiospace.bookings"

function isBrowser() {
  return typeof window !== "undefined"
}

function readAll(): Booking[] {
  if (!isBrowser()) {
    return []
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return []
    }

    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) {
      return []
    }

    return parsed.filter(
      (item): item is Booking =>
        typeof item === "object" &&
        item !== null &&
        typeof (item as Booking).id === "string" &&
        typeof (item as Booking).userId === "string"
    )
  } catch {
    return []
  }
}

function writeAll(bookings: Booking[]) {
  if (!isBrowser()) {
    return
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings))
}

function createId() {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID()
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
}

export function getBookings(userId: string): Booking[] {
  return readAll()
    .filter((booking) => booking.userId === userId)
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
}

export function isBooked(userId: string, workspaceId: string) {
  return readAll().some(
    (booking) =>
      booking.userId === userId && booking.workspaceId === workspaceId
  )
}

export function addBooking(userId: string, workspace: Workspace): Booking {
  const existing = readAll().find(
    (booking) =>
      booking.userId === userId && booking.workspaceId === workspace.id
  )

  if (existing) {
    return existing
  }

  const booking: Booking = {
    id: createId(),
    userId,
    workspaceId: workspace.id,
    title: workspace.title,
    square: workspace.square,
    workplace: workspace.workplace,
    price: workspace.price,
    image: workspace.image,
    link: workspace.link,
    createdAt: new Date().toISOString(),
  }

  writeAll([booking, ...readAll()])
  return booking
}

export function deleteBooking(userId: string, bookingId: string) {
  writeAll(
    readAll().filter(
      (booking) =>
        !(booking.userId === userId && booking.id === bookingId)
    )
  )
}
