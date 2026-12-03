"use client"

import type { ChangeEvent, FormEvent } from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { toast } from "@/components/ui/toast"
import { authClient } from "@/lib/auth-client"
import { authFetch } from "@/lib/auth-token"
import { WORKSPACES_API } from "@/lib/workspaces"

type WorkspaceForm = {
  title: string
  square: string
  workplace: string
  price: string
  image: string
  link: string
}

const initialForm: WorkspaceForm = {
  title: "",
  square: "",
  workplace: "",
  price: "",
  image: "",
  link: "",
}

export default function AddWorkspacePage() {
  const router = useRouter()
  const { data: session } = authClient.useSession()
  const [formData, setFormData] = useState<WorkspaceForm>(initialForm)

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    const ownerId = session?.user.id
    if (!ownerId) {
      router.push("/signin?redirect=/add-workspace")
      return
    }

    try {
      const response = await authFetch(`${WORKSPACES_API}/add-workspace`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error("Failed to add workspace")
      }

      toast.add({
        type: "success",
        title: "Workspace added",
        description: `${formData.title} is now live in the workspace list.`,
      })
      setFormData(initialForm)
      router.push("/workspace")
    } catch {
      toast.add({
        type: "error",
        title: "Could not add workspace",
        description: "Something went wrong. Please try again.",
      })
    }
  }

  return (
    <main className="min-h-screen bg-[#f5f5f3] px-4 py-10 sm:px-6 lg:px-10">
      <div className="mx-auto w-full max-w-3xl rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-semibold tracking-[-0.02em] text-[#0d1321]">
          Add New Workspace
        </h1>
        <p className="mt-1 text-sm text-neutral-500">
          Fill in the details below to list a new workspace.
        </p>

        <form onSubmit={handleSubmit} className="mt-8">
          <FieldGroup className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Field className="md:col-span-2">
              <FieldLabel htmlFor="title">Workspace Title</FieldLabel>
              <Input
                id="title"
                name="title"
                type="text"
                required
                placeholder="e.g., Office Space"
                value={formData.title}
                onChange={handleChange}
                className="h-11"
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="square">Square (Area)</FieldLabel>
              <Input
                id="square"
                name="square"
                type="text"
                required
                placeholder="e.g., 45 m"
                value={formData.square}
                onChange={handleChange}
                className="h-11"
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="workplace">Workplace (Capacity)</FieldLabel>
              <Input
                id="workplace"
                name="workplace"
                type="number"
                min={0}
                required
                placeholder="e.g., 2"
                value={formData.workplace}
                onChange={handleChange}
                className="h-11"
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="price">Price ($ / Month)</FieldLabel>
              <Input
                id="price"
                name="price"
                type="number"
                min={0}
                required
                placeholder="e.g., 120"
                value={formData.price}
                onChange={handleChange}
                className="h-11"
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="link">Link / Slug</FieldLabel>
              <Input
                id="link"
                name="link"
                type="text"
                required
                placeholder="e.g., /workspaces/office-space"
                value={formData.link}
                onChange={handleChange}
                className="h-11"
              />
            </Field>

            <Field className="md:col-span-2">
              <FieldLabel htmlFor="image">Image URL</FieldLabel>
              <Input
                id="image"
                name="image"
                type="url"
                required
                placeholder="https://images.unsplash.com/..."
                value={formData.image}
                onChange={handleChange}
                className="h-11"
              />
              <FieldDescription>
                Paste a direct image link from Unsplash or elsewhere.
              </FieldDescription>
            </Field>
          </FieldGroup>

          <Button
            type="submit"
            className="mt-8 h-12 w-full rounded-lg bg-[#a4e80c] text-[13px] font-bold uppercase tracking-[0.04em] text-[#0b0b0b] hover:bg-[#b2f000]"
          >
            Add Workspace
          </Button>
        </form>
      </div>
    </main>
  )
}
