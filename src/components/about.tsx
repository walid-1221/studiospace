import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

const lime = "#a4e80c"

function ExperienceBadge() {
  return (
    <div className="absolute left-[515px] top-0 hidden h-[177px] w-[165px] lg:block">
      <svg
        aria-hidden="true"
        viewBox="0 0 165 177"
        className="absolute inset-0 h-full w-full"
      >
        <path
          d="M26 0H139A26 26 0 0 1 165 26V58A22 29 0 0 0 165 116V151A26 26 0 0 1 139 177H26A26 26 0 0 1 0 151V26A26 26 0 0 1 26 0Z"
          fill={lime}
        />
      </svg>
      <div className="relative flex h-full flex-col items-center justify-center text-center text-[#0b0b0b]">
        <span className="text-[46px] font-normal leading-none tracking-[-0.04em]">
          12+
        </span>
        <span className="mt-3 text-[13px] font-medium leading-[1.3]">
          Successful Years
          <br />
          Experience
        </span>
      </div>
    </div>
  )
}

export function About() {
  return (
    <section className="w-full bg-white px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
      <div className="relative mx-auto w-full max-w-[1300px]">
        <span
          aria-hidden="true"
          className="absolute right-[15%] top-6 hidden size-3 rounded-full bg-[#a4e80c] lg:block"
        />

        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
          <div className="relative mx-auto w-full max-w-[489px] lg:mx-0 lg:w-[489px]">
            <div className="relative aspect-[489/433] overflow-hidden rounded-[20px] bg-neutral-100">
              <Image
                src="/images/about-workspace.jpg"
                alt="A professional writing in a notebook while working on a laptop"
                fill
                sizes="(min-width: 1024px) 489px, 90vw"
                className="object-cover object-center"
              />
            </div>

            <ExperienceBadge />

            <span
              aria-hidden="true"
              className="absolute left-[592px] top-[262px] hidden size-3.5 rounded-full bg-[#a4e80c] lg:block"
            />
          </div>

          <div className="w-full max-w-[517px] lg:pt-1">
            <div className="flex items-center gap-2.5">
              <span
                className="grid size-5 place-items-center rounded-full text-[#0b0b0b]"
                style={{ backgroundColor: lime }}
              >
                <Plus className="size-3.5" strokeWidth={3} />
              </span>
              <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0b0b0b]">
                About Us
              </span>
            </div>

            <h2 className="mt-5 text-[40px] font-semibold leading-[1.05] tracking-[-0.035em] text-[#0d1321] sm:text-[46px] lg:text-[50px]">
              Modern workspace that
              <span
                className="mt-1 block font-normal italic"
                style={{ fontFamily: "var(--font-instrument-serif)" }}
              >
                for your success
              </span>
            </h2>

            <Separator className="my-7 bg-neutral-200" />

            <p className="text-[15px] leading-7 text-[#6b7280]">
              <span className="block">
                We believe that great work happens when you&apos;re in the right
                environment
              </span>
              <span className="block">
                That&apos;s why we&apos;ve designed every corner of our space to
                be clean
              </span>
            </p>

            <Button
              render={<Link href="#" />}
              className="mt-10 h-11 gap-0 rounded-md p-1 pl-6 text-[12px] font-bold uppercase tracking-[0.06em] text-[#0b0b0b] hover:brightness-105"
              style={{ backgroundColor: lime }}
            >
              <span className="pr-4">About Us</span>
              <span className="grid size-9 place-items-center rounded-md border border-[#0b0b0b] bg-white text-[#0b0b0b]">
                <ArrowUpRight className="size-4" strokeWidth={2} />
              </span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
