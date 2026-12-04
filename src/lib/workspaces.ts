export type Workspace = {
  id: string
  ownerId: string
  title: string
  square: string
  workplace: string
  price: string
  image: string
  link: string
}

export type ApiWorkspace = Partial<Omit<Workspace, "id">> & {
  _id?: string
  id?: string
}

export const WORKSPACES_API =
  process.env.NEXT_PUBLIC_API_URL ?? "https://studiospace-server-flax.vercel.app/workspace"

export const fallbackWorkspaces: Workspace[] = [
  {
    id: "seed-conference-hall",
    ownerId: "",
    title: "Conference Hall",
    square: "45 m",
    workplace: "2",
    price: "120",
    image: "/images/funfact-office.jpg",
    link: "/workspace",
  },
  {
    id: "seed-interview-space",
    ownerId: "",
    title: "Interview Space",
    square: "30 m",
    workplace: "3",
    price: "90",
    image: "/images/funfact-meeting.jpg",
    link: "/workspace",
  },
]

export function normalizeWorkspace(
  doc: ApiWorkspace,
  index: number
): Workspace {
  return {
    id: doc._id ?? doc.id ?? `workspace-${index}`,
    ownerId: doc.ownerId ?? "",
    title: doc.title ?? "Untitled Workspace",
    square: doc.square ?? "",
    workplace: doc.workplace ?? "",
    price: doc.price ?? "",
    image: doc.image ?? "/images/funfact-office.jpg",
    link: doc.link ?? "#",
  }
}
