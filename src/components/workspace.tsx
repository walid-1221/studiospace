"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  Armchair,
  ArrowUpRight,
  Banknote,
  ChevronLeft,
  ChevronRight,
  Plus,
  Ruler,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  useCarousel,
} from "@/components/ui/carousel"
import {
  fallbackWorkspaces,
  normalizeWorkspace,
  WORKSPACES_API,
  type ApiWorkspace,
  type Workspace as WorkspaceItem,
} from "@/lib/workspaces"

const lime = "#a4e80c"

const mosaicTiles = [
  { top: "10%", left: "46%", size: 58 },
  { top: "6%", left: "61%", size: 40 },
  { top: "17%", left: "56%", size: 30 },
  { top: "9%", left: "70%", size: 70 },
  { top: "25%", left: "63%", size: 44 },
  { top: "19%", left: "79%", size: 36 },
  { top: "30%", left: "74%", size: 55 },
  { top: "36%", left: "59%", size: 38 },
  { top: "40%", left: "83%", size: 46 },
  { top: "14%", left: "39%", size: 34 },
  { top: "33%", left: "90%", size: 50 },
  { top: "5%", left: "86%", size: 42 },
]

function Marquee({ items }: { items: string[] }) {
  const base = items.length > 0 ? items : ["Workspaces"]
  const copies = Math.max(3, Math.ceil(8 / base.length))
  const sequence = Array.from({ length: copies }, () => base).flat()

  return (
    <div className="relative overflow-hidden py-4" style={{ backgroundColor: lime }}>
      <div
        className="flex w-max"
        style={{ animation: "marquee 52s linear infinite" }}
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center">
            {sequence.map((item, index) => (
              <span key={`${copy}-${index}`} className="flex items-center">
                <span className="whitespace-nowrap px-5 text-[40px] font-bold uppercase leading-none tracking-[-0.02em] text-[#0b0b0b] sm:text-[52px] lg:text-[60px]">
                  {item}
                </span>
                <span
                  aria-hidden="true"
                  className="text-[22px] leading-none text-[#0b0b0b]/80"
                >
                  ✦
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function Mosaic() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 hidden sm:block"
    >
      {mosaicTiles.map((tile, index) => (
        <span
          key={index}
          className="absolute bg-white/[0.03]"
          style={{
            top: tile.top,
            left: tile.left,
            width: tile.size,
            height: tile.size,
          }}
        />
      ))}
    </div>
  )
}

function AutoScroll() {
  const { api } = useCarousel()

  useEffect(() => {
    if (!api) {
      return
    }

    const timer = setInterval(() => api.scrollNext(), 3500)
    return () => clearInterval(timer)
  }, [api])

  return null
}

function CarouselControls() {
  const { scrollPrev, scrollNext } = useCarousel()

  return (
    <div className="mt-8 flex items-center justify-center gap-3">
      <Button
        type="button"
        size="icon"
        onClick={scrollPrev}
        aria-label="Previous workspace"
        className="size-11 rounded-full border-0 text-[#0b0b0b] hover:brightness-105"
        style={{ backgroundColor: lime }}
      >
        <ChevronLeft className="size-5" strokeWidth={2.2} />
      </Button>
      <Button
        type="button"
        size="icon"
        onClick={scrollNext}
        aria-label="Next workspace"
        className="size-11 rounded-full border-0 text-[#0b0b0b] hover:brightness-105"
        style={{ backgroundColor: lime }}
      >
        <ChevronRight className="size-5" strokeWidth={2.2} />
      </Button>
    </div>
  )
}

function WorkspaceCard({
  workspace,
  index,
}: {
  workspace: WorkspaceItem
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
            nativeButton={false}
            render={<Link href={`/workspace/${workspace.id}`} />}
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

function WorkspaceGridCard({
  workspace,
  index,
}: {
  workspace: WorkspaceItem
  index: number
}) {
  const number = String(index + 1).padStart(2, "0")

  return (
    <article className="group flex flex-col overflow-hidden rounded-[14px] bg-[#123a3b] ring-1 ring-white/10">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#0d2b30]">
        <Image
          src={workspace.image}
          alt={workspace.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
        />
        <span
          aria-hidden="true"
          className="absolute left-4 top-4 rounded-full px-3 py-1 text-[11px] font-bold tracking-[0.08em] text-[#0b0b0b]"
          style={{ backgroundColor: lime }}
        >
          {number}
        </span>
      </div>

      <div className="flex flex-1 flex-col bg-gradient-to-b from-[#18403d] to-[#0d2b30] p-5 text-white">
        <h2 className="truncate text-[20px] font-semibold tracking-[-0.01em]">
          {workspace.title}
        </h2>

        <div className="mt-4 space-y-2.5 text-[13px] text-white/85">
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
          nativeButton={false}
          render={<Link href={`/workspace/${workspace.id}`} />}
          className="mt-5 h-auto w-full justify-between gap-0 rounded-lg p-1 pl-5 text-[12px] font-bold uppercase tracking-[0.06em] text-[#0b0b0b] hover:brightness-105"
          style={{ backgroundColor: lime }}
        >
          Get Workplace
          <span className="grid size-9 place-items-center rounded-md border border-[#0b0b0b] bg-white text-[#0b0b0b]">
            <ArrowUpRight className="size-4" strokeWidth={2} />
          </span>
        </Button>
      </div>
    </article>
  )
}

export function Workspace({
  limit,
  variant = "carousel",
}: {
  limit?: number
  variant?: "carousel" | "grid"
}) {
  const [workspaces, setWorkspaces] = useState<WorkspaceItem[]>(fallbackWorkspaces)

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

  const visibleWorkspaces =
    typeof limit === "number" ? workspaces.slice(0, limit) : workspaces

  return (
    <div className="relative mx-auto w-full max-w-[1900px] overflow-hidden rounded-[20px] bg-[#0c2b33]">
      <Marquee items={visibleWorkspaces.map((workspace) => workspace.title)} />

      <div className="relative">
        <Mosaic />

        <div className="relative z-10 px-4 pb-16 pt-8 text-center sm:px-6 sm:pb-20 sm:pt-10">
          <span
            aria-hidden="true"
            className="mx-auto block size-3 rounded-full"
            style={{ backgroundColor: lime }}
          />

          <div className="mt-12 flex items-center justify-center gap-2">
            <span
              className="grid size-5 place-items-center rounded-full text-[#0b0b0b]"
              style={{ backgroundColor: lime }}
            >
              <Plus className="size-3.5" strokeWidth={3} />
            </span>
            <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white">
              Meet Space
            </span>
          </div>

          <h1 className="mt-5 text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-[44px] lg:text-[50px]">
            Discover Our Professional
            <span
              className="mt-1 block font-normal italic"
              style={{ fontFamily: "var(--font-instrument-serif)" }}
            >
              Deskly Meet Space
            </span>
          </h1>

          <div className="mx-auto mt-12 w-full max-w-[1280px] sm:mt-14">
            {visibleWorkspaces.length === 0 ? (
              <p className="py-16 text-[15px] text-white/70">
                No workspaces yet. Add one from the add workspace page.
              </p>
            ) : variant === "grid" ? (
              <div className="grid grid-cols-1 gap-6 text-left sm:grid-cols-2 lg:grid-cols-3">
                {visibleWorkspaces.map((workspace, index) => (
                  <WorkspaceGridCard
                    key={workspace.id}
                    workspace={workspace}
                    index={index}
                  />
                ))}
              </div>
            ) : (
              <Carousel opts={{ loop: true, align: "start" }} className="w-full">
                <AutoScroll />
                <CarouselContent className="ml-0">
                  {visibleWorkspaces.map((workspace, index) => (
                    <CarouselItem key={workspace.id} className="basis-full pl-0">
                      <WorkspaceCard workspace={workspace} index={index} />
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselControls />
              </Carousel>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
