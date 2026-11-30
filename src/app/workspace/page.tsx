"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  Armchair,
  ArrowUpRight,
  Banknote,
  ChevronDown,
  Ruler,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  fallbackWorkspaces,
  normalizeWorkspace,
  WORKSPACES_API,
  type ApiWorkspace,
  type Workspace,
} from "@/lib/workspaces"

const lime = "#a4e80c"

const navLinks = [
  { label: "Home", hasChevron: true },
  { label: "Pages", hasChevron: true },
  { label: "Workspace", hasChevron: true },
  { label: "News", hasChevron: true },
  { label: "Contact", hasChevron: false },
]

function WorkspaceNav() {
  return (
    <header className="flex h-[90px] items-center justify-between">
      <Link href="/" className="flex items-center gap-2.5">
        <span className="grid size-10 place-items-center" style={{ color: lime }}>
          <ArrowUpRight className="size-8" strokeWidth={2.6} />
        </span>
        <span
          className="text-[28px] font-bold tracking-[-0.04em]"
          style={{ color: lime }}
        >
          Deskly
        </span>
      </Link>

      <nav className="hidden items-center gap-7 lg:flex xl:gap-9">
        {navLinks.map((link) => (
          <Link
            key={link.label}
            href={
              link.label === "Home"
                ? "/"
                : `/${link.label.toLowerCase()}`
            }
            className="flex items-center gap-1.5 text-[15px] font-medium text-white/90 transition-colors hover:text-white"
          >
            {link.label}
            {link.hasChevron ? (
              <ChevronDown className="size-4" strokeWidth={2} />
            ) : null}
          </Link>
        ))}
      </nav>

      <Link
        href="/#contact"
        className="group inline-flex items-center gap-3 rounded-lg bg-white py-1.5 pl-5 pr-1.5 text-[13px] font-bold uppercase tracking-[0.02em] text-[#0b0b0b] transition-colors hover:bg-neutral-100"
      >
        <span className="hidden sm:inline">Contact Us</span>
        <span
          className="grid size-9 place-items-center rounded-md text-[#0b0b0b] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          style={{ backgroundColor: lime }}
        >
          <ArrowUpRight className="size-4" strokeWidth={2.5} />
        </span>
      </Link>
    </header>
  )
}

function WorkspaceCard({
  workspace,
  index,
}: {
  workspace: Workspace
  index: number
}) {
  const number = String(index + 1).padStart(2, "0")

  return (
    <article className="overflow-hidden rounded-[14px] bg-[#123a3b] md:grid md:grid-cols-[300px_1fr]">
      <div className="flex flex-col">
        <div className="px-6 py-5" style={{ backgroundColor: lime }}>
          <h2 className="truncate text-[20px] font-semibold tracking-[-0.01em] text-[#0b0b0b]">
            {workspace.title}
          </h2>
        </div>

        <div className="flex flex-1 flex-col bg-gradient-to-b from-[#18403d] to-[#0d2b30] p-6 text-white">
          <span
            aria-hidden="true"
            className="self-end text-[80px] font-light leading-none tracking-[-0.05em] text-transparent"
            style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.85)" }}
          >
            {number}
          </span>

          <div className="mt-auto space-y-3 pt-10 text-[14px] text-white/90">
            <p className="flex items-center gap-2.5">
              <Ruler className="size-4 text-white/70" strokeWidth={1.6} />
              <span>Square: {workspace.square}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Armchair className="size-4 text-white/70" strokeWidth={1.6} />
              <span>Workplace: {workspace.workplace}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Banknote className="size-4 text-white/70" strokeWidth={1.6} />
              <span>Price: {workspace.price}$ Per Month</span>
            </p>
          </div>

          <Button
            render={<Link href={workspace.link || "#"} />}
            className="mt-6 h-auto w-full max-w-[230px] justify-between gap-0 rounded-lg p-1 pl-5 text-[12px] font-bold uppercase tracking-[0.06em] text-[#0b0b0b] hover:brightness-105"
            style={{ backgroundColor: lime }}
          >
            Get Workplace
            <span className="grid size-9 place-items-center rounded-md border border-[#0b0b0b] bg-white text-[#0b0b0b]">
              <ArrowUpRight className="size-4" strokeWidth={2} />
            </span>
          </Button>
        </div>
      </div>

      <div className="relative min-h-[260px] md:min-h-[500px]">
        <Image
          src={workspace.image}
          alt={workspace.title}
          fill
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="object-cover object-center"
        />
      </div>
    </article>
  )
}

export default function WorkSpacePage() {
  const [workspaces, setWorkspaces] = useState<Workspace[]>(fallbackWorkspaces)

  useEffect(() => {
    let active = true

    const load = async () => {
      try {
        const res = await fetch(`${WORKSPACES_API}/workspaces`, {
          cache: "no-store",
        })
        if (!res.ok) {
          return
        }

        const data = (await res.json()) as ApiWorkspace[]
        if (!active || !Array.isArray(data)) {
          return
        }

        setWorkspaces(data.map(normalizeWorkspace))
      } catch {
        // keep the last known workspaces if the API is unavailable
      }
    }

    load()
    const timer = setInterval(load, 5000)
    window.addEventListener("focus", load)

    return () => {
      active = false
      clearInterval(timer)
      window.removeEventListener("focus", load)
    }
  }, [])

  return (
    <main className="flex flex-1 flex-col bg-white">
      <section className="w-full bg-white px-3 pb-4 pt-2 sm:px-4 lg:px-6">
        <div className="relative mx-auto w-full max-w-[1840px] overflow-hidden rounded-[24px] bg-[#0c2b33]">
          <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 xl:px-10">
            <WorkspaceNav />

            <div className="flex flex-col items-center pb-20 pt-10 text-center sm:pb-24 sm:pt-14">
              <h1 className="text-[40px] font-semibold leading-none tracking-[-0.03em] text-white sm:text-[52px]">
                Workspaces
              </h1>

              <nav
                aria-label="Breadcrumb"
                className="mt-7 inline-flex items-center gap-3 rounded-full bg-white/[0.06] px-6 py-3 text-[14px] ring-1 ring-white/10"
              >
                <Link
                  href="/"
                  className="text-white/70 transition-colors hover:text-white"
                >
                  Home
                </Link>
                <span className="text-white/30">/</span>
                <span className="font-medium text-white">Workspaces</span>
              </nav>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-white px-4 pb-20 pt-16 sm:px-6 lg:px-10">
        <div className="relative mx-auto w-full max-w-[1290px]">
          <span
            aria-hidden="true"
            className="absolute -top-10 right-2 hidden size-3 rounded-full sm:block"
            style={{ backgroundColor: lime }}
          />

          {workspaces.length === 0 ? (
            <p className="py-16 text-center text-[15px] text-neutral-500">
              No workspaces yet. Add one from the add workspace page.
            </p>
          ) : (
            <div className="flex flex-col gap-8 lg:gap-10">
              {workspaces.map((workspace, index) => (
                <WorkspaceCard
                  key={workspace.id}
                  workspace={workspace}
                  index={index}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
