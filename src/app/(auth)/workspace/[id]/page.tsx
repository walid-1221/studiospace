"use client"

import { Suspense, useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, ArrowUpRight, Armchair, Banknote, Ruler } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { toast } from "@/components/ui/toast"
import { authClient } from "@/lib/auth-client"
import { authFetch } from "@/lib/auth-token"
import { addBooking, isBooked } from "@/lib/bookings"
import {
  fallbackWorkspaces,
  normalizeWorkspace,
  WORKSPACES_API,
  type ApiWorkspace,
  type Workspace,
} from "@/lib/workspaces"

function Stat({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Ruler
  label: string
  value: string
}) {
  return (
    <Card className="bg-white/4 ring-1 ring-white/10">
      <CardContent className="flex flex-col gap-3 p-5">
        <span className="grid size-10 place-items-center rounded-full bg-white/10 text-white">
          <Icon className="size-5" strokeWidth={1.8} />
        </span>
        <div>
          <p className="text-[12px] uppercase tracking-[0.14em] text-white/50">
            {label}
          </p>
          <p className="mt-1 text-[18px] font-semibold text-white">
            {value || "—"}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}

export default function WorkspaceDetailPage() {
  return (
    <Suspense
      fallback={
        <main className="flex flex-1 flex-col bg-white">
          <section className="w-full bg-white px-2 py-2 sm:px-3 sm:py-3">
            <div className="mx-auto w-full max-w-[1900px] rounded-[20px] bg-[#0c2b33] py-24 text-center text-white/60">
              Loading workspace...
            </div>
          </section>
        </main>
      }
    >
      <WorkspaceDetail />
    </Suspense>
  )
}

function WorkspaceDetail() {
  const params = useParams<{ id: string }>()
  const router = useRouter()
  const { data: session } = authClient.useSession()
  const id = params.id
  const [workspace, setWorkspace] = useState<Workspace | null>(null)
  const [booked, setBooked] = useState(false)
  const [status, setStatus] = useState<"loading" | "ready" | "missing">(
    "loading"
  )

  useEffect(() => {
    let active = true

    const syncBooking = async () => {
      const userId = session?.user.id
      if (!active) {
        return
      }

      if (!userId || !workspace) {
        setBooked(false)
        return
      }

      setBooked(isBooked(userId, workspace.id))
    }

    syncBooking()

    return () => {
      active = false
    }
  }, [session?.user.id, workspace])

  function handleBook() {
    if (!workspace) {
      return
    }

    const userId = session?.user.id

    if (!userId) {
      toast.add({
        type: "info",
        title: "Sign in required",
        description: "Please sign in to book this workspace.",
      })
      router.push(`/signin?redirect=/workspace/${workspace.id}`)
      return
    }

    if (isBooked(userId, workspace.id)) {
      setBooked(true)
      toast.add({
        type: "info",
        title: "Already booked",
        description: "This workspace is already in My Booking.",
      })
      return
    }

    addBooking(userId, workspace)
    setBooked(true)
    toast.add({
      type: "success",
      title: "Booking confirmed",
      description: `${workspace.title} has been added to My Booking.`,
    })
  }

  useEffect(() => {
    let active = true

    const load = async () => {
      try {
        const response = await authFetch(
          `${WORKSPACES_API}/workspace/${encodeURIComponent(id)}`,
          { cache: "no-store" }
        )

        if (response.ok) {
          const data = (await response.json()) as ApiWorkspace
          if (active) {
            setWorkspace(normalizeWorkspace(data, 0))
            setStatus("ready")
          }
          return
        }
      } catch {
        // fall back to the public list below
      }

      try {
        const response = await fetch(`${WORKSPACES_API}/workspaces`, {
          cache: "no-store",
        })

        if (response.ok) {
          const data = (await response.json()) as ApiWorkspace[]
          const match = data.find(
            (item) => normalizeWorkspace(item, 0).id === id
          )

          if (match) {
            if (active) {
              setWorkspace(normalizeWorkspace(match, 0))
              setStatus("ready")
            }
            return
          }
        }
      } catch {
        // fall back to bundled workspaces below
      }

      const fallback = fallbackWorkspaces.find((item) => item.id === id)
      if (active) {
        if (fallback) {
          setWorkspace(fallback)
          setStatus("ready")
        } else {
          setWorkspace(null)
          setStatus("missing")
        }
      }
    }

    load()

    return () => {
      active = false
    }
  }, [id])

  return (
    <main className="flex flex-1 flex-col bg-white">
      <section className="w-full bg-white px-2 py-2 sm:px-3 sm:py-3">
        <div className="relative mx-auto w-full max-w-[1900px] overflow-hidden rounded-[20px] bg-[#0c2b33] text-white">
         <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-8 sm:py-12">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Button
                variant="ghost"
                nativeButton={false}
                render={<Link href="/workspace" />}
                className="h-10 rounded-lg px-3 text-[14px] text-white/70 hover:bg-white/10 hover:text-white"
              >
                <ArrowLeft className="size-4" />
                Back to Workspaces
              </Button>
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/40">
                Workspace Details
              </span>
            </div>

            {status === "loading" ? (
              <div className="py-24 text-center text-white/60">
                Loading workspace...
              </div>
            ) : status === "missing" || !workspace ? (
              <div className="py-24 text-center">
                <h1 className="text-2xl font-semibold">Workspace not found</h1>
                <p className="mt-2 text-white/60">
                  The workspace you are looking for does not exist.
                </p>
                <Button
                  nativeButton={false}
                  render={<Link href="/workspace" />}
                  className="mt-6 h-11 gap-2 rounded-lg bg-[#a4e80c] px-6 text-[13px] font-bold uppercase tracking-[0.04em] text-[#0b0b0b] hover:brightness-105"
                >
                  Browse Workspaces
                  <ArrowUpRight className="size-4" />
                </Button>
              </div>
            ) : (
              <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-12">
                <div className="relative h-105 overflow-hidden rounded-[18px] bg-white/5 lg:aspect-auto lg:min-h-130">
                  <Image
                    src={workspace.image}
                    alt={workspace.title}
                    fill
                    priority
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-col">
                  <span
                    className="inline-flex w-fit items-center gap-2 rounded-full bg-[#a4e80c] px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.12em] text-[#0b0b0b]"
                  >
                    <span className="size-1.5 rounded-full bg-[#0b0b0b]" />
                    Workspace
                  </span>

                  <h1 className="mt-5 text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-[44px]">
                    {workspace.title}
                  </h1>

                  <p className="mt-4 max-w-140 text-[15px] leading-7 text-white/70">
                    A {workspace.square || "spacious"} workspace for up to{" "}
                    {workspace.workplace || "several"} people, available for{" "}
                    {workspace.price || "a flexible"} per month. Book it now and
                    make it your next productive base.
                  </p>

                  <Separator className="my-8 bg-white/10" />

                  <div className="grid gap-4 sm:grid-cols-3">
                    <Stat icon={Ruler} label="Square" value={workspace.square} />
                    <Stat
                      icon={Armchair}
                      label="Workplace"
                      value={workspace.workplace}
                    />
                    <Stat
                      icon={Banknote}
                      label="Price"
                      value={`${workspace.price}$`}
                    />
                  </div>

                  <div className="mt-8 flex items-end justify-between gap-6 rounded-[16px] bg-white/4 p-5 ring-1 ring-white/10">
                    <div>
                      <p className="text-[12px] uppercase tracking-[0.16em] text-white/50">
                        Starting from
                      </p>
                      <p className="mt-1 text-[30px] font-semibold leading-none">
                        {workspace.price}$
                        <span className="text-[14px] font-normal text-white/50">
                          {" "}
                          / month
                        </span>
                      </p>
                    </div>
                    <Button
                      type="button"
                      onClick={handleBook}
                      className="h-12 gap-2 rounded-lg bg-[#a4e80c] px-6 text-[13px] font-bold uppercase tracking-[0.04em] text-[#0b0b0b] hover:brightness-105"
                    >
                      {booked ? "Booked" : "Book Now"}
                      <ArrowUpRight className="size-4" />
                    </Button>
                  </div>

                  {workspace.link && workspace.link !== "#" ? (
                    <p className="mt-5 text-[13px] text-white/45">
                      Reference:{" "}
                      <span className="text-white/70">{workspace.link}</span>
                    </p>
                  ) : null}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
