"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowUpRight,
  Building2,
  CalendarCheck,
  LogOut,
  Mail,
  Settings,
  User,
} from "lucide-react"

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"
import { LogoMark } from "@/components/logo"
import { authClient } from "@/lib/auth-client"
import { clearAuthTokenCookie } from "@/lib/auth-token"
import { getAvatarSrc, getInitials } from "@/lib/avatar"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/workspace", label: "Workspace" },
  { href: "/my-workspace", label: "My Workspace", authOnly: true },
  { href: "/my-booking", label: "My Booking", authOnly: true },
  { href: "/add-workspace", label: "Add Workspace", authOnly: true },
]

export function Navbar() {
  const router = useRouter()
  const { data: session, isPending } = authClient.useSession()

  const displayName = session?.user.name || session?.user.email || "User"
  const avatarSrc = getAvatarSrc({
    image: session?.user.image,
    email: session?.user.email,
    size: 128,
  })
  const initials = getInitials(session?.user.name, session?.user.email)

  async function handleSignOut() {
    await authClient.signOut()
    await clearAuthTokenCookie()
    router.push("/")
    router.refresh()
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-neutral-200/70 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto flex h-[90px] w-full max-w-[1440px] items-center justify-between px-4 sm:px-6 xl:px-10">
        <Link href="/" className="flex items-center gap-2.5">
          <LogoMark className="size-10" />
          <span className="text-[28px] font-bold tracking-[-0.04em] text-[#0b0b0b]">
            Deskly
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex xl:gap-9">
          {navLinks
            .filter((link) => !link.authOnly || session)
            .map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="flex items-center gap-1.5 text-[15px] font-medium text-[#0b0b0b] transition-opacity hover:opacity-60"
              >
                {link.label}
              </Link>
            ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          {isPending ? (
            <div className="h-11 w-32" aria-hidden="true" />
          ) : session ? (
            <>
              <HoverCard>
                <HoverCardTrigger
                  render={<button type="button" />}
                  delay={150}
                  className="flex items-center gap-2 rounded-full py-1 pl-1 pr-2 text-left transition-colors hover:bg-neutral-100"
                >
                  <Avatar className="size-9">
                    <AvatarImage src={avatarSrc} alt={displayName} />
                    <AvatarFallback>{initials}</AvatarFallback>
                  </Avatar>
                  <span className="hidden max-w-[150px] truncate text-[14px] font-medium text-[#0b0b0b] sm:inline">
                    {displayName}
                  </span>
                </HoverCardTrigger>

                <HoverCardContent align="end" className="w-72 p-0">
                  <div className="flex items-center gap-3 border-b border-neutral-100 p-4">
                    <Avatar className="size-12">
                      <AvatarImage src={avatarSrc} alt={displayName} />
                      <AvatarFallback>{initials}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                      <p className="truncate text-[15px] font-semibold text-[#0d1321]">
                        {displayName}
                      </p>
                      <p className="mt-0.5 flex items-center gap-1.5 truncate text-[13px] text-[#6b7280]">
                        <Mail className="size-3.5 shrink-0" strokeWidth={1.8} />
                        {session.user.email}
                      </p>
                    </div>
                  </div>

                  <div className="p-1.5">
                    <Link
                      href="/profile"
                      className="flex items-center gap-2.5 rounded-md px-3 py-2 text-[14px] font-medium text-[#0b0b0b] transition-colors hover:bg-neutral-100"
                    >
                      <User className="size-4 text-[#6b7280]" strokeWidth={1.8} />
                      Profile
                    </Link>
                    <Link
                      href="/profile/update"
                      className="flex items-center gap-2.5 rounded-md px-3 py-2 text-[14px] font-medium text-[#0b0b0b] transition-colors hover:bg-neutral-100"
                    >
                      <Settings
                        className="size-4 text-[#6b7280]"
                        strokeWidth={1.8}
                      />
                      Update details
                    </Link>
                    <Link
                      href="/my-workspace"
                      className="flex items-center gap-2.5 rounded-md px-3 py-2 text-[14px] font-medium text-[#0b0b0b] transition-colors hover:bg-neutral-100"
                    >
                      <Building2
                        className="size-4 text-[#6b7280]"
                        strokeWidth={1.8}
                      />
                      My workspace
                    </Link>
                    <Link
                      href="/my-booking"
                      className="flex items-center gap-2.5 rounded-md px-3 py-2 text-[14px] font-medium text-[#0b0b0b] transition-colors hover:bg-neutral-100"
                    >
                      <CalendarCheck
                        className="size-4 text-[#6b7280]"
                        strokeWidth={1.8}
                      />
                      My booking
                    </Link>
                  </div>

                  <div className="border-t border-neutral-100 p-1.5">
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-left text-[14px] font-medium text-[#b42318] transition-colors hover:bg-red-50"
                    >
                      <LogOut className="size-4" strokeWidth={1.8} />
                      Sign out
                    </button>
                  </div>
                </HoverCardContent>
              </HoverCard>

              <Button
                variant="ghost"
                onClick={handleSignOut}
                className="h-10 rounded-lg px-4 text-[14px] font-semibold text-[#0b0b0b] hover:bg-neutral-100"
              >
                Sign Out
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="ghost"
                render={<Link href="/signin" />}
                className="h-10 rounded-lg px-4 text-[14px] font-semibold text-[#0b0b0b] hover:bg-neutral-100"
              >
                Sign In
              </Button>

              <Button
                render={<Link href="/signup" />}
                className="group h-11 gap-2 rounded-lg bg-[#a4e80c] px-5 text-[13px] font-bold uppercase tracking-[0.02em] text-[#0b0b0b] hover:bg-[#b2f000] sm:px-6"
              >
                Sign Up
                <ArrowUpRight className="size-4" strokeWidth={2.5} />
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
