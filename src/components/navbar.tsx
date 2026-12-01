"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowUpRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { authClient } from "@/lib/auth-client"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/workspace", label: "Workspace" },
  { href: "/add-workspace", label: "Add Workspace" },
]

export function Navbar() {
  const router = useRouter()
  const { data: session, isPending } = authClient.useSession()

  async function handleSignOut() {
    await authClient.signOut()
    router.push("/")
    router.refresh()
  }

  return (
    <header className="w-full bg-white">
      <div className="mx-auto flex h-[90px] w-full max-w-[1440px] items-center justify-between px-4 sm:px-6 xl:px-10">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="grid size-10 place-items-center rounded-[10px] bg-[#0b0b0b] text-white">
            <ArrowUpRight className="size-6" strokeWidth={2.4} />
          </span>
          <span className="text-[28px] font-bold tracking-[-0.04em] text-[#0b0b0b]">
            Deskly
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex xl:gap-9">
          {navLinks.map((link) => (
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
              <span className="hidden max-w-[180px] truncate text-[14px] font-medium text-[#0b0b0b] sm:inline">
                {session.user.name || session.user.email}
              </span>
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
