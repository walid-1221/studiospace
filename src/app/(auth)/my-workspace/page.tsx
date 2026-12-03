"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  Armchair,
  ArrowUpRight,
  Banknote,
  Plus,
  Ruler,
  Trash2,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"
import { authClient } from "@/lib/auth-client"
import { authFetch } from "@/lib/auth-token"
import {
  normalizeWorkspace,
  WORKSPACES_API,
  type ApiWorkspace,
  type Workspace,
} from "@/lib/workspaces"

const lime = "#a4e80c"

function WorkspaceCard({
  workspace,
  onDelete,
  deleting,
}: {
  workspace: Workspace
  onDelete: (workspace: Workspace) => void
  deleting: boolean
}) {
  const stats = [
    { icon: Ruler, label: "Square", value: workspace.square || "—" },
    { icon: Armchair, label: "Workplace", value: workspace.workplace || "—" },
    { icon: Banknote, label: "Price", value: workspace.price ? `${workspace.price}$` : "—" },
  ]

  return (
    <article className="group overflow-hidden rounded-[16px] border border-neutral-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      <Link
        href={`/workspace/${workspace.id}`}
        className="block"
        aria-label={`View ${workspace.title}`}
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
          <Image
            src={workspace.image}
            alt={workspace.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      </Link>

      <div className="p-5">
        <h2 className="truncate text-[20px] font-semibold tracking-[-0.01em] text-[#0d1321]">
          {workspace.title}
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
            render={<Link href={`/workspace/${workspace.id}`} />}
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
            onClick={() => onDelete(workspace)}
            disabled={deleting}
            aria-label={`Delete ${workspace.title}`}
            title="Delete workspace"
            className="size-11 shrink-0 rounded-lg border-red-200 text-[#b42318] hover:bg-red-50 hover:text-[#b42318]"
          >
            <Trash2 className="size-4" strokeWidth={1.9} />
          </Button>
        </div>
      </div>
    </article>
  )
}

export default function MyWorkspacePage() {
  const router = useRouter()
  const { data: session, isPending } = authClient.useSession()
  const userId = session?.user.id
  const [workspaces, setWorkspaces] = useState<Workspace[]>([])
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading")
  const [deletingId, setDeletingId] = useState<string | null>(null)

  useEffect(() => {
    if (isPending) {
      return
    }

    if (!userId) {
      router.replace("/signin?redirect=/my-workspace")
      return
    }

    let active = true

    const load = async () => {
      try {
        const res = await authFetch(
          `${WORKSPACES_API}/workspaces?ownerId=${encodeURIComponent(userId)}`,
          { cache: "no-store" }
        )

        if (!res.ok) {
          throw new Error("Failed to fetch workspaces")
        }

        const data = (await res.json()) as ApiWorkspace[]
        if (!active) {
          return
        }

        setWorkspaces(
          Array.isArray(data) ? data.map(normalizeWorkspace) : []
        )
        setStatus("ready")
      } catch {
        if (active) {
          setWorkspaces([])
          setStatus("error")
        }
      }
    }

    load()

    return () => {
      active = false
    }
  }, [isPending, userId, router])

  async function handleDelete(workspace: Workspace) {
    if (!userId) {
      return
    }

    const confirmed = window.confirm(
      `Delete "${workspace.title}"? This cannot be undone.`
    )
    if (!confirmed) {
      return
    }

    setDeletingId(workspace.id)

    try {
      const res = await authFetch(
        `${WORKSPACES_API}/workspaces/${encodeURIComponent(
          workspace.id
        )}?ownerId=${encodeURIComponent(userId)}`,
        { method: "DELETE" }
      )

      if (!res.ok) {
        throw new Error("Failed to delete workspace")
      }

      setWorkspaces((prev) =>
        prev.filter((item) => item.id !== workspace.id)
      )
      toast.add({
        type: "success",
        title: "Workspace deleted",
        description: `${workspace.title} has been removed.`,
      })
    } catch {
      toast.add({
        type: "error",
        title: "Could not delete workspace",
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
                <Plus className="size-3.5" strokeWidth={3} />
              </span>
              <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0b0b0b]">
                My Workspace
              </span>
            </div>

            <h1 className="mt-5 text-[34px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#0d1321] sm:text-[44px]">
              Your Added{" "}
              <span
                className="font-normal italic"
                style={{ fontFamily: "var(--font-instrument-serif)" }}
              >
                Workspaces
              </span>
            </h1>
            <p className="mt-3 max-w-[520px] text-[15px] leading-7 text-[#6b7280]">
              Everything you have listed in one place. Open any workspace to
              review its details.
            </p>
          </div>

          <Button
            nativeButton={false}
            render={<Link href="/add-workspace" />}
            className="h-12 gap-2 self-start rounded-lg px-6 text-[12px] font-bold uppercase tracking-[0.06em] text-[#0b0b0b] hover:brightness-105 sm:self-auto"
            style={{ backgroundColor: lime }}
          >
            <Plus className="size-4" strokeWidth={2.5} />
            Add Workspace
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
        ) : status === "error" ? (
          <div className="mt-12 rounded-[16px] border border-neutral-200 bg-white px-6 py-16 text-center">
            <h2 className="text-xl font-semibold text-[#0d1321]">
              Could not load your workspaces
            </h2>
            <p className="mt-2 text-[14px] text-[#6b7280]">
              Please try again in a moment.
            </p>
          </div>
        ) : workspaces.length === 0 ? (
          <div className="mt-12 rounded-[16px] border border-neutral-200 bg-white px-6 py-16 text-center">
            <h2 className="text-xl font-semibold text-[#0d1321]">
              No workspaces yet
            </h2>
            <p className="mt-2 text-[14px] text-[#6b7280]">
              You have not added any workspace. Create your first listing to see
              it here.
            </p>
            <Button
              nativeButton={false}
              render={<Link href="/add-workspace" />}
              className="mt-6 h-11 gap-2 rounded-lg px-6 text-[12px] font-bold uppercase tracking-[0.06em] text-[#0b0b0b] hover:brightness-105"
              style={{ backgroundColor: lime }}
            >
              <Plus className="size-4" strokeWidth={2.5} />
              Add Workspace
            </Button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {workspaces.map((workspace) => (
              <WorkspaceCard
                key={workspace.id}
                workspace={workspace}
                onDelete={handleDelete}
                deleting={deletingId === workspace.id}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
