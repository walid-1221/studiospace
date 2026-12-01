"use client"

import Link from "next/link"
import {
  ArrowUpRight,
  Building2,
  Mail,
  Pencil,
  UserRound,
} from "lucide-react"

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { authClient } from "@/lib/auth-client"
import { getAvatarSrc, getInitials } from "@/lib/avatar"

const lime = "#a4e80c"

function formatDate(value?: string | Date | null) {
  if (!value) {
    return "—"
  }

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) {
    return "—"
  }

  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })
}

export default function ProfilePage() {
  const { data: session, isPending } = authClient.useSession()

  if (isPending) {
    return (
      <main className="flex flex-1 flex-col bg-[#f5f5f3]">
        <section className="mx-auto w-full max-w-[900px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
          <div className="h-[360px] animate-pulse rounded-[20px] bg-neutral-200/70" />
        </section>
      </main>
    )
  }

  if (!session) {
    return (
      <main className="flex flex-1 flex-col bg-[#f5f5f3]">
        <section className="mx-auto w-full max-w-[900px] px-4 py-16 text-center sm:px-6 lg:px-10">
          <h1 className="text-2xl font-semibold text-[#0d1321]">
            Please sign in to view your profile
          </h1>
          <Button
            nativeButton={false}
            render={<Link href="/signin?redirect=/profile" />}
            className="mt-6 h-11 gap-2 rounded-lg px-6 text-[12px] font-bold uppercase tracking-[0.06em] text-[#0b0b0b] hover:brightness-105"
            style={{ backgroundColor: lime }}
          >
            Sign In
            <ArrowUpRight className="size-4" strokeWidth={2.5} />
          </Button>
        </section>
      </main>
    )
  }

  const user = session.user
  const displayName = user.name || user.email || "User"
  const avatarSrc = getAvatarSrc({
    image: user.image,
    email: user.email,
    size: 192,
  })
  const initials = getInitials(user.name, user.email)

  const details = [
    { icon: UserRound, label: "Full name", value: user.name || "—" },
    { icon: Mail, label: "Email address", value: user.email },
    { icon: UserRound, label: "Member since", value: formatDate(user.createdAt) },
  ]

  return (
    <main className="flex flex-1 flex-col bg-[#f5f5f3]">
      <section className="mx-auto w-full max-w-[900px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
        <div className="flex flex-col gap-2">
          <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#8a8f98]">
            Account
          </span>
          <h1 className="text-[34px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#0d1321] sm:text-[44px]">
            My{" "}
            <span
              className="font-normal italic"
              style={{ fontFamily: "var(--font-instrument-serif)" }}
            >
              Profile
            </span>
          </h1>
        </div>

        <div className="mt-8 overflow-hidden rounded-[20px] border border-neutral-200 bg-white shadow-sm">
          <div
            className="h-28 w-full"
            style={{
              background:
                "linear-gradient(120deg, #0c2b33 0%, #123a3b 55%, #1c4a45 100%)",
            }}
          />

          <div className="px-6 pb-8 sm:px-8">
            <div className="-mt-14 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex items-end gap-4">
                <Avatar className="size-24 ring-4 ring-white">
                  <AvatarImage src={avatarSrc} alt={displayName} />
                  <AvatarFallback>{initials}</AvatarFallback>
                </Avatar>
                <div className="pb-1">
                  <h2 className="text-[24px] font-semibold tracking-[-0.02em] text-[#0d1321]">
                    {displayName}
                  </h2>
                  <p className="mt-1 text-[14px] text-[#6b7280]">
                    {user.email}
                  </p>
                </div>
              </div>

              <Button
                nativeButton={false}
                render={<Link href="/profile/update" />}
                className="h-11 gap-2 self-start rounded-lg px-5 text-[12px] font-bold uppercase tracking-[0.06em] text-[#0b0b0b] hover:brightness-105 sm:self-auto"
                style={{ backgroundColor: lime }}
              >
                <Pencil className="size-4" strokeWidth={2} />
                Update Details
              </Button>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {details.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="rounded-[14px] border border-neutral-200 bg-[#fafafa] p-4"
                >
                  <span className="grid size-9 place-items-center rounded-full bg-white text-[#0d1321] ring-1 ring-neutral-200">
                    <Icon className="size-4" strokeWidth={1.8} />
                  </span>
                  <p className="mt-3 text-[12px] uppercase tracking-[0.1em] text-[#8a8f98]">
                    {label}
                  </p>
                  <p className="mt-1 truncate text-[15px] font-medium text-[#0d1321]">
                    {value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-neutral-100 pt-6">
              <Button
                nativeButton={false}
                render={<Link href="/my-workspace" />}
                variant="outline"
                className="h-11 gap-2 rounded-lg px-5 text-[13px] font-semibold text-[#0b0b0b]"
              >
                <Building2 className="size-4" strokeWidth={1.8} />
                My Workspace
              </Button>
              <Button
                nativeButton={false}
                render={<Link href="/add-workspace" />}
                variant="outline"
                className="h-11 gap-2 rounded-lg px-5 text-[13px] font-semibold text-[#0b0b0b]"
              >
                <ArrowUpRight className="size-4" strokeWidth={2} />
                Add Workspace
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
