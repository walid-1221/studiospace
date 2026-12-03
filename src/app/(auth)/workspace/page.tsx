import { Workspace } from "@/components/workspace"

export default function WorkSpacePage() {
  return (
    <main className="flex flex-1 flex-col bg-white">
      <section className="w-full bg-white px-2 py-2 sm:px-3 sm:py-3">
        <Workspace variant="grid" />
      </section>
    </main>
  )
}
