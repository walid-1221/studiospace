"use client"

import type { FormEvent } from "react"
import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, CheckCircle2, Save } from "lucide-react"

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { authClient } from "@/lib/auth-client"
import { getAvatarSrc, getInitials } from "@/lib/avatar"

const lime = "#a4e80c"

type SessionUser = {
  id: string
  name: string
  email: string
  image?: string | null
}

function UpdateProfileForm({ user }: { user: SessionUser }) {
  const router = useRouter()
  const [name, setName] = useState(user.name ?? "")
  const [image, setImage] = useState(user.image ?? "")
  const [status, setStatus] = useState<"idle" | "saving" | "success" | "error">(
    "idle"
  )
  const [error, setError] = useState<string | null>(null)

  const previewSrc = getAvatarSrc({
    image,
    email: user.email,
    size: 256,
  })
  const initials = getInitials(name, user.email)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus("saving")
    setError(null)

    try {
      const { error: updateError } = await authClient.updateUser({
        name: name.trim(),
        image: image.trim() || null,
      })

      if (updateError) {
        setStatus("error")
        setError(updateError.message ?? "Could not update your details.")
        return
      }

      setStatus("success")
      router.refresh()
    } catch (err) {
      setStatus("error")
      setError(
        err instanceof Error ? err.message : "Could not update your details."
      )
    }
  }

  return (
    <div className="mt-8 overflow-hidden rounded-[20px] border border-neutral-200 bg-white shadow-sm">
      <div className="grid gap-0 md:grid-cols-[300px_1fr]">
        <div className="flex flex-col items-center gap-4 border-b border-neutral-100 bg-[#fafafa] p-8 text-center md:border-b-0 md:border-r">
          <Avatar className="size-28 ring-4 ring-white">
            <AvatarImage src={previewSrc} alt={name || "Profile photo"} />
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-[16px] font-semibold text-[#0d1321]">
              {name || "Your name"}
            </p>
            <p className="mt-1 text-[13px] text-[#6b7280]">{user.email}</p>
          </div>
          <p className="max-w-[200px] text-[12px] leading-5 text-[#8a8f98]">
            Paste an image link below to set your profile photo. Leave it empty
            to keep the default avatar.
          </p>
        </div>

        <form className="p-6 sm:p-8" onSubmit={handleSubmit}>
          <FieldGroup className="gap-6">
            <Field>
              <FieldLabel htmlFor="name">Full Name</FieldLabel>
              <Input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                placeholder="Jane Doe"
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="h-11"
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="image">Profile Photo URL</FieldLabel>
              <Input
                id="image"
                name="image"
                type="url"
                placeholder="https://example.com/photo.jpg"
                value={image}
                onChange={(event) => setImage(event.target.value)}
                className="h-11"
              />
              <FieldDescription>
                Use a direct image link. Clear this field to use the default
                photo.
              </FieldDescription>
            </Field>

            <Field>
              <FieldLabel htmlFor="email">Email Address</FieldLabel>
              <Input
                id="email"
                name="email"
                type="email"
                value={user.email}
                disabled
                readOnly
                className="h-11"
              />
              <FieldDescription>
                Your email is used to sign in and cannot be changed here.
              </FieldDescription>
            </Field>

            {error ? (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            ) : null}

            {status === "success" ? (
              <p
                role="status"
                className="flex items-center gap-2 rounded-lg bg-[#eef8d6] px-4 py-3 text-sm font-medium text-[#3d5a09]"
              >
                <CheckCircle2 className="size-4" strokeWidth={2.2} />
                Your details have been updated.
              </p>
            ) : null}

            <div className="flex flex-wrap items-center gap-3">
              <Button
                type="submit"
                disabled={status === "saving"}
                className="h-11 gap-2 rounded-lg px-6 text-[12px] font-bold uppercase tracking-[0.06em] text-[#0b0b0b] hover:brightness-105"
                style={{ backgroundColor: lime }}
              >
                <Save className="size-4" strokeWidth={2} />
                {status === "saving" ? "Saving..." : "Save Changes"}
              </Button>
              <Button
                nativeButton={false}
                render={<Link href="/profile" />}
                variant="outline"
                className="h-11 gap-2 rounded-lg px-5 text-[13px] font-semibold text-[#0b0b0b]"
              >
                Cancel
              </Button>
            </div>
          </FieldGroup>
        </form>
      </div>
    </div>
  )
}

export default function UpdateProfilePage() {
  const { data: session, isPending } = authClient.useSession()

  return (
    <main className="flex flex-1 flex-col bg-[#f5f5f3]">
      <section className="mx-auto w-full max-w-[900px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
        <Link
          href="/profile"
          className="inline-flex items-center gap-2 text-[13px] font-medium text-[#6b7280] transition-colors hover:text-[#0d1321]"
        >
          <ArrowLeft className="size-4" strokeWidth={2} />
          Back to profile
        </Link>

        <h1 className="mt-4 text-[30px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#0d1321] sm:text-[38px]">
          Update your{" "}
          <span
            className="font-normal italic"
            style={{ fontFamily: "var(--font-instrument-serif)" }}
          >
            details
          </span>
        </h1>
        <p className="mt-2 max-w-[520px] text-[15px] leading-7 text-[#6b7280]">
          Change how your name and photo appear across the workspace.
        </p>

        {isPending ? (
          <div className="mt-8 h-[420px] animate-pulse rounded-[20px] bg-neutral-200/70" />
        ) : session ? (
          <UpdateProfileForm
            key={session.user.id}
            user={{
              id: session.user.id,
              name: session.user.name ?? "",
              email: session.user.email,
              image: session.user.image,
            }}
          />
        ) : (
          <div className="mt-8 rounded-[20px] border border-neutral-200 bg-white p-8 text-center">
            <p className="text-[15px] text-[#6b7280]">
              Please sign in to update your details.
            </p>
            <Button
              nativeButton={false}
              render={<Link href="/signin?redirect=/profile/update" />}
              className="mt-5 h-11 gap-2 rounded-lg px-6 text-[12px] font-bold uppercase tracking-[0.06em] text-[#0b0b0b] hover:brightness-105"
              style={{ backgroundColor: lime }}
            >
              Sign In
            </Button>
          </div>
        )}
      </section>
    </main>
  )
}
