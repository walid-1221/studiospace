"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  Armchair,
  ArrowUpRight,
  Banknote,
  CalendarCheck,
  Plus,
  Ruler,
  Trash2,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"
import { authClient } from "@/lib/auth-client"
import {
  deleteBooking,
  getBookings,
  type Booking,
} from "@/lib/bookings"

const lime = "#a4e80c"

function BookingCard({
  booking,
  onDelete,
  deleting,
}: {
  booking: Booking
  onDelete: (booking: Booking) => void
  deleting: boolean
}) {
  const stats = [
    { icon: Ruler, label: "Square", value: booking.square || "—" },
    { icon: Armchair, label: "Workplace", value: booking.workplace || "—" },
    {
      icon: Banknote,
      label: "Price",
      value: booking.price ? `${booking.price}$` : "—",
    },
  ]

  return (
    <article className="group overflow-hidden rounded-[16px] border border-neutral-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      <Link
        href={`/workspace/${booking.workspaceId}`}
        className="block"
        aria-label={`View ${booking.title}`}
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
          <Image
            src={booking.image}
            alt={booking.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      </Link>

      <div className="p-5">
        <h2 className="truncate text-[20px] font-semibold tracking-[-0.01em] text-[#0d1321]">
          {booking.title}
        </h2>

        <div className="mt-4 space-y-2.5 text-[13px] text-[#6b7280]">
          {stats.map(({ icon: Icon, label, value }) => (
            <p key={label} className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-2">
                <Icon className="size-4 text-[#8a8f98]" strokeWidth={1.8} />
                {label}
              </span>
              <span className="font-medium text-[#0d1321]">{value}</span>
            </p>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-2">
          <Button
            nativeButton={false}
            render={<Link href={`/workspace/${booking.workspaceId}`} />}
            className="h-11 flex-1 justify-between rounded-lg p-1 pl-5 text-[12px] font-bold uppercase tracking-[0.06em] text-[#0b0b0b] hover:brightness-105"
            style={{ backgroundColor: lime }}
          >
            View Details
            <span className="grid size-9 place-items-center rounded-md border border-[#0b0b0b] bg-white text-[#0b0b0b]">
              <ArrowUpRight className="size-4" strokeWidth={2} />
            </span>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => onDelete(booking)}
            disabled={deleting}
            aria-label={`Remove ${booking.title} booking`}
            title="Remove booking"
            className="size-11 shrink-0 rounded-lg border-red-200 text-[#b42318] hover:bg-red-50 hover:text-[#b42318]"
          >
            <Trash2 className="size-4" strokeWidth={1.9} />
          </Button>
        </div>
      </div>
    </article>
  )
}

export default function MyBookingPage() {
  const router = useRouter()
  const { data: session, isPending } = authClient.useSession()
  const userId = session?.user.id
  const [bookings, setBookings] = useState<Booking[]>([])
  const [status, setStatus] = useState<"loading" | "ready">("loading")
  const [deletingId, setDeletingId] = useState<string | null>(null)

  useEffect(() => {
    if (isPending) {
      return
    }

    if (!userId) {
      router.replace("/signin?redirect=/my-booking")
      return
    }

    let active = true

    const load = async () => {
      const next = getBookings(userId)
      if (active) {
        setBookings(next)
        setStatus("ready")
      }
    }

    load()

    return () => {
      active = false
    }
  }, [isPending, userId, router])

  function handleDelete(booking: Booking) {
    if (!userId) {
      return
    }

    const confirmed = window.confirm(
      `Remove "${booking.title}" from My Booking?`
    )
    if (!confirmed) {
      return
    }

    setDeletingId(booking.id)

    try {
      deleteBooking(userId, booking.id)
      setBookings((prev) =>
        prev.filter((item) => item.id !== booking.id)
      )
      toast.add({
        type: "success",
        title: "Booking removed",
        description: `${booking.title} has been removed from My Booking.`,
      })
    } catch {
      toast.add({
        type: "error",
        title: "Could not remove booking",
        description: "Something went wrong. Please try again.",
      })
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <main className="flex flex-1 flex-col bg-[#f5f5f3]">
      <section className="mx-auto w-full max-w-[1300px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span
                className="grid size-5 place-items-center rounded-full text-[#0b0b0b]"
                style={{ backgroundColor: lime }}
              >
                <CalendarCheck className="size-3.5" strokeWidth={2.6} />
              </span>
              <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0b0b0b]">
                My Booking
              </span>
            </div>

            <h1 className="mt-5 text-[34px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#0d1321] sm:text-[44px]">
              Your{" "}
              <span
                className="font-normal italic"
                style={{ fontFamily: "var(--font-instrument-serif)" }}
              >
                Bookings
              </span>
            </h1>
            <p className="mt-3 max-w-[520px] text-[15px] leading-7 text-[#6b7280]">
              Every workspace you booked in one place. Remove a booking whenever
              you no longer need it.
            </p>
          </div>

          <Button
            nativeButton={false}
            render={<Link href="/workspace" />}
            className="h-12 gap-2 self-start rounded-lg px-6 text-[12px] font-bold uppercase tracking-[0.06em] text-[#0b0b0b] hover:brightness-105 sm:self-auto"
            style={{ backgroundColor: lime }}
          >
            <Plus className="size-4" strokeWidth={2.5} />
            Browse Workspaces
          </Button>
        </div>

        {status === "loading" ? (
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="h-[420px] animate-pulse rounded-[16px] bg-neutral-200/70"
              />
            ))}
          </div>
        ) : bookings.length === 0 ? (
          <div className="mt-12 rounded-[16px] border border-neutral-200 bg-white px-6 py-16 text-center">
            <h2 className="text-xl font-semibold text-[#0d1321]">
              No bookings yet
            </h2>
            <p className="mt-2 text-[14px] text-[#6b7280]">
              You have not booked any workspace. Find a space and book it to see
              it here.
            </p>
            <Button
              nativeButton={false}
              render={<Link href="/workspace" />}
              className="mt-6 h-11 gap-2 rounded-lg px-6 text-[12px] font-bold uppercase tracking-[0.06em] text-[#0b0b0b] hover:brightness-105"
              style={{ backgroundColor: lime }}
            >
              <Plus className="size-4" strokeWidth={2.5} />
              Browse Workspaces
            </Button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {bookings.map((booking) => (
              <BookingCard
                key={booking.id}
                booking={booking}
                onDelete={handleDelete}
                deleting={deletingId === booking.id}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
