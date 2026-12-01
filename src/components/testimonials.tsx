import Image from "next/image"
import Link from "next/link"
import { Play, Plus, Quote, Star } from "lucide-react"

const lime = "#a4e80c"

const quote =
  "Accelerate your innovation journey with time to expertise of world I get more work done here than anywhere else. The space is quiet, clean, and comfortable—exactly what I needed for my daily workflow."

type Member = {
  avatar: string
  name: string
  role: string
}

const members: Member[] = [
  { avatar: "/images/avatar-1.jpg", name: "Albert Flores", role: "Freelancer" },
  { avatar: "/images/avatar-2.jpg", name: "Jenny Wilson", role: "Designer" },
  { avatar: "/images/avatar-3.jpg", name: "Cameron Fox", role: "Developer" },
]

function ProfileCard({ member, className }: { member: Member; className?: string }) {
  return (
    <div
      className={`flex items-center gap-3.5 rounded-[16px] bg-white p-5 shadow-[0_16px_40px_rgba(13,19,33,0.06)] ${className ?? ""}`}
    >
      <div className="relative size-12 shrink-0 overflow-hidden rounded-full bg-neutral-200">
        <Image
          src={member.avatar}
          alt={member.name}
          fill
          sizes="48px"
          className="object-cover object-center"
        />
      </div>
      <div>
        <p className="text-[15px] font-semibold leading-tight text-[#0d1321]">
          {member.name}
        </p>
        <p className="mt-1 text-[14px] leading-tight text-[#8a8f98]">
          {member.role}
        </p>
      </div>
    </div>
  )
}

function TestimonialCard({
  className,
  showDot,
}: {
  className?: string
  showDot?: boolean
}) {
  return (
    <div
      className={`relative rounded-[16px] bg-white p-6 shadow-[0_16px_40px_rgba(13,19,33,0.06)] ${className ?? ""}`}
    >
      {showDot ? (
        <span
          aria-hidden="true"
          className="absolute -right-2 -top-2 size-4 rounded-full"
          style={{ backgroundColor: lime }}
        />
      ) : null}

      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-1.5" aria-label="Rated 5 out of 5">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star
              key={index}
              aria-hidden="true"
              className="size-[22px] fill-[#f6a623] text-[#f6a623]"
            />
          ))}
        </div>
        <Quote
          aria-hidden="true"
          className="size-8 shrink-0 rotate-180 fill-[#ececec] text-[#ececec]"
        />
      </div>

      <p className="mt-5 text-[15px] leading-[1.9] text-[#6b7280]">
        &ldquo;{quote}&rdquo;
      </p>
    </div>
  )
}

function VideoCard() {
  return (
    <div className="group relative min-h-[420px] flex-1 overflow-hidden rounded-[16px] bg-neutral-200 lg:min-h-0">
      <Image
        src="/images/workspace.jpg"
        alt="A member working at a desk in the studio"
        fill
        sizes="(min-width: 1024px) 25vw, 100vw"
        className="object-cover object-center"
      />
      <Link
        href="#"
        className="absolute bottom-4 left-4 inline-flex items-center gap-3 rounded-[10px] px-5 py-3 text-[13px] font-bold uppercase tracking-[0.08em] text-[#0b0b0b] transition-transform hover:scale-[1.02]"
        style={{ backgroundColor: lime }}
      >
        Watch Video
        <Play className="size-4 fill-[#0b0b0b]" />
      </Link>
    </div>
  )
}

export function Testimonials() {
  return (
    <section className="w-full bg-[#f7f7f5] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
      <div className="mx-auto w-full max-w-[1300px]">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-2">
            <span
              className="grid size-5 place-items-center rounded-full text-[#0b0b0b]"
              style={{ backgroundColor: lime }}
            >
              <Plus className="size-3.5" strokeWidth={3} />
            </span>
            <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0b0b0b]">
              Testimonials
            </span>
          </div>

          <h2 className="mt-5 text-[34px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#0d1321] sm:text-[46px] lg:text-[52px]">
            Hear What Our Members
            <span
              className="mt-1 block font-normal italic"
              style={{ fontFamily: "var(--font-instrument-serif)" }}
            >
              Are Saying About Us
            </span>
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <VideoCard />

          <div className="flex flex-col gap-5">
            <ProfileCard member={members[0]} />
            <TestimonialCard className="flex-1" />
          </div>

          <div className="flex flex-col gap-5">
            <TestimonialCard showDot />
            <ProfileCard member={members[1]} />
          </div>

          <div className="flex flex-col gap-5 lg:pt-8">
            <ProfileCard member={members[2]} />
            <TestimonialCard className="flex-1" />
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center gap-3 text-center sm:flex-row sm:justify-center">
          <span
            className="rounded-full px-4 py-1.5 text-[13px] font-medium text-[#0b0b0b]"
            style={{ backgroundColor: lime }}
          >
            Join
          </span>
          <p className="text-[14px] text-[#4a4a4a]">
            Avoid wasting time and energy searching for solutions.{" "}
            <Link
              href="#"
              className="font-semibold text-[#0b0b0b] underline underline-offset-2"
            >
              Leave A Review
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}
