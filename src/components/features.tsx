import type { CSSProperties } from "react"
import {
  Armchair,
  Coffee,
  KeyRound,
  Package,
  Presentation,
  Printer,
  Wifi,
  type LucideIcon,
} from "lucide-react"

import { Card, CardContent, CardTitle } from "@/components/ui/card"
import { cn } from "cn"

type Feature = {
  number: string
  title: string
  icon: LucideIcon
  active?: boolean
}

const topFeatures: Feature[] = [
  { number: "01", title: "High-Speed\nInternet", icon: Wifi, active: true },
  {
    number: "02",
    title: "Comfortable Work\nEnvironment",
    icon: Armchair,
  },
  { number: "03", title: "Flexible Workspace\nOptions", icon: Printer },
  { number: "04", title: "Meeting & Conference\nFacilities", icon: Presentation },
]

const bottomFeatures: Feature[] = [
  { number: "05", title: "Free Coffee &\nRefreshments", icon: Coffee },
  { number: "06", title: "24/7 Secure\nAccess", icon: KeyRound },
  { number: "07", title: "Printing & Office\nEssentials", icon: Package },
]

const cardStyle = { "--card-spacing": "0px" } as CSSProperties

function Arch({ active }: { active?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 160"
      fill="none"
      className="absolute inset-0 h-full w-full"
    >
      <defs>
        <linearGradient id="feature-arch" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9fe800" />
          <stop offset="100%" stopColor="#d9f77a" />
        </linearGradient>
      </defs>
      <path
        d="M4 158A156 156 0 0 1 316 158"
        stroke={active ? "url(#feature-arch)" : "#d4d4d4"}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

function FeatureItem({ feature }: { feature: Feature }) {
  const Icon = feature.icon

  return (
    <Card
      style={cardStyle}
      className="relative items-center gap-0 overflow-visible rounded-none bg-transparent py-0 ring-0"
    >
      <div className="relative aspect-[2/1] w-full">
        <Arch active={feature.active} />
        <span className="absolute inset-x-0 top-[35%] text-center text-[20px] font-semibold tracking-[-0.01em] text-[#0d1321]">
          {feature.number}
        </span>
      </div>

      <div
        className={cn(
          "relative z-10 -mt-[46px] grid size-[66px] shrink-0 place-items-center rounded-full",
          feature.active
            ? "bg-[#a4e80c] text-white"
            : "bg-[#dceca8] text-[#0b0b0b]"
        )}
      >
        <Icon className="size-8" strokeWidth={1.5} />
        {feature.active ? (
          <span className="absolute -right-1 bottom-1 size-2.5 rounded-full bg-[#a4e80c]">
            <span className="sr-only">Active</span>
          </span>
        ) : null}
      </div>

      <CardContent className="mt-6 flex w-full justify-center px-2">
        <CardTitle className="max-w-[260px] whitespace-pre-line text-center text-[20px] font-semibold leading-[1.25] text-[#0d1321]">
          {feature.title}
        </CardTitle>
      </CardContent>
    </Card>
  )
}

export function Features() {
  return (
    <section className="w-full bg-white px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
      <div className="mx-auto w-full max-w-[1307px]">
        <div className="grid grid-cols-1 gap-x-4 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
          {topFeatures.map((feature) => (
            <FeatureItem key={feature.number} feature={feature} />
          ))}
        </div>

        <div className="mx-auto mt-16 grid w-full max-w-[968px] grid-cols-1 gap-x-4 gap-y-16 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {bottomFeatures.map((feature) => (
            <FeatureItem key={feature.number} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  )
}
