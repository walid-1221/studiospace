import type { CSSProperties } from "react"
import Image from "next/image"
import Link from "next/link"
import { Plus } from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"
import { cn } from "cn"

const lime = "#a4e80c"
const cardStyle = { "--card-spacing": "2rem" } as CSSProperties

type Stat = {
  value: string
  tone: "lime" | "white"
}

const stats: Stat[] = [
  { value: "79%", tone: "lime" },
  { value: "85%", tone: "white" },
  { value: "90%", tone: "white" },
]

const copy =
  "Most of our members experience a noticeable boost in their daily productivity. With a calm environment, fast internet"

function ImageCard({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative min-h-[280px] overflow-hidden rounded-[12px] bg-neutral-200 sm:min-h-[300px]">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 92vw"
        className="object-cover object-center"
      />
    </div>
  )
}

function StatCard({ value, tone }: Stat) {
  const isLime = tone === "lime"

  return (
    <Card
      style={cardStyle}
      className={cn(
        "min-h-[280px] justify-center gap-0 rounded-[12px] py-(--card-spacing) ring-0 sm:min-h-[300px]",
        isLime ? "bg-[#d2ee72]" : "border border-neutral-200 bg-white"
      )}
    >
      <CardContent>
        <p className="text-[56px] font-normal leading-none tracking-[-0.03em] text-[#0d1321] sm:text-[64px]">
          {value}
        </p>
        <h3 className="mt-5 text-[20px] font-semibold leading-snug text-[#0d1321]">
          Increased Productivity
        </h3>
        <p className="mt-3 max-w-[330px] text-[14px] leading-[1.9] text-[#3f3f3f]">
          {copy}
        </p>
      </CardContent>
    </Card>
  )
}

export function FunFacts() {
  return (
    <section className="w-full bg-[#f5f5f3] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
      <div className="mx-auto w-full max-w-[1296px]">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-2">
            <span
              className="grid size-5 place-items-center rounded-full text-[#0b0b0b]"
              style={{ backgroundColor: lime }}
            >
              <Plus className="size-3.5" strokeWidth={3} />
            </span>
            <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0b0b0b]">
              Funfacts
            </span>
          </div>

          <div className="relative">
            <h2 className="mt-5 max-w-[1060px] text-[34px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#0d1321] sm:text-[46px] lg:text-[52px]">
              AHighlights That Capture Our Journey
              <span className="block">
                Toward Success{" "}
                <span
                  className="font-normal italic"
                  style={{ fontFamily: "var(--font-instrument-serif)" }}
                >
                  Toward Success
                </span>
              </span>
            </h2>
            <span
              aria-hidden="true"
              className="absolute left-[38%] top-[58%] hidden size-3 rounded-full bg-[#a4e80c] lg:block"
            />
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          <ImageCard
            src="/images/funfact-team.jpg"
            alt="Team members collaborating around a shared workspace table"
          />
          <StatCard {...stats[0]} />
          <ImageCard
            src="/images/funfact-office.jpg"
            alt="Professionals working on laptops in a bright office"
          />
          <StatCard {...stats[1]} />
          <ImageCard
            src="/images/funfact-meeting.jpg"
            alt="Two colleagues talking over notebooks at a table"
          />
          <StatCard {...stats[2]} />
        </div>

        <div className="mt-10 flex flex-col items-center gap-5">
          <div className="flex flex-wrap items-center justify-center gap-2.5 text-[14px] text-[#4a4a4a]">
            <span
              className="rounded-full px-4 py-1.5 text-[13px] font-medium text-[#0b0b0b]"
              style={{ backgroundColor: lime }}
            >
              Free
            </span>
            <span>Trusted by 100+ Professional</span>
            <Link
              href="#"
              className="font-semibold text-[#0b0b0b] underline underline-offset-2"
            >
              Contact Us
            </Link>
          </div>
          <span
            aria-hidden="true"
            className="size-3 rounded-full"
            style={{ backgroundColor: lime }}
          />
        </div>
      </div>
    </section>
  )
}
