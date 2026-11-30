import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Star } from "lucide-react"

const avatars = [
  { src: "/images/avatar-1.jpg", alt: "Community member" },
  { src: "/images/avatar-2.jpg", alt: "Community member" },
  { src: "/images/avatar-3.jpg", alt: "Community member" },
]

function ContourLines() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 900 800"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      className="pointer-events-none absolute -left-48 top-[-14%] h-[140%] w-[75%] text-white/[0.06]"
    >
      {Array.from({ length: 16 }).map((_, index) => (
        <ellipse
          key={index}
          cx="150"
          cy="380"
          rx={170 + index * 34}
          ry={250 + index * 34}
          transform="rotate(-18 150 380)"
        />
      ))}
    </svg>
  )
}

function ArrowDoodle({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 90 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M82 52c-14 3-29-1-36-12-5-8-2-18 7-23" />
      <path d="M53 9l-8 7 9 6" />
    </svg>
  )
}

export function Banner() {
  return (
    <section className="w-full bg-white px-3 pb-4 pt-2 sm:px-4 lg:px-6">
      <div className="relative mx-auto w-full max-w-[1840px] overflow-hidden rounded-[28px] bg-[#0c2b33] text-white">
        <ContourLines />

        <span className="absolute right-[10%] top-12 hidden size-3.5 rounded-full bg-[#b7e600] lg:block" />

        <span
          aria-hidden="true"
          className="absolute right-0 top-1/2 hidden h-24 w-9 -translate-y-1/2 translate-x-1/2 rounded-full border-2 border-[#b7e600] lg:block"
        />

        <div className="relative mx-auto grid w-full max-w-[1440px] items-center gap-10 px-6 py-12 sm:px-8 lg:grid-cols-2 lg:gap-8 lg:py-16 xl:px-12">
          <div className="max-w-[720px]">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] py-1 pr-4 pl-1 text-[13px] font-medium text-white ring-1 ring-white/10">
              <span className="grid size-7 place-items-center rounded-full bg-[#b7e600]">
                <Star className="size-4 fill-white text-white" />
              </span>
              4.5 Star 500 reviews
            </div>

            <h1 className="mt-7 text-[42px] font-semibold leading-[1.02] tracking-[-0.04em] text-white sm:text-6xl lg:text-[64px] xl:text-[72px]">
              <span className="block">A Modern Workspace</span>
              <span className="mt-1 flex flex-wrap items-center gap-4 sm:gap-5">
                <span className="block">for Modern</span>
                <span className="inline-flex items-center rounded-full border border-white/40 bg-white/5 p-1 align-middle">
                  <span className="flex -space-x-3">
                    {avatars.map((avatar) => (
                      <span
                        key={avatar.src}
                        className="relative size-10 overflow-hidden rounded-full ring-2 ring-[#0c2b33]"
                      >
                        <Image
                          src={avatar.src}
                          alt={avatar.alt}
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      </span>
                    ))}
                  </span>
                  <span className="ml-1.5 grid size-10 place-items-center rounded-full bg-[#b7e600] text-xs font-bold text-[#0b0b0b]">
                    20k
                  </span>
                </span>
              </span>
              <span
                className="mt-1 block text-[42px] font-normal italic leading-none text-[#b7e600] sm:text-6xl lg:text-[64px] xl:text-[72px]"
                style={{ fontFamily: "var(--font-instrument-serif)" }}
              >
                Professionals
              </span>
            </h1>

            <p className="mt-6 max-w-[560px] text-[15px] leading-7 text-white/80 sm:text-base">
              Our co-working space brings together comfort, flexibility, and a
              productive environment for professionals of all kinds.
            </p>

            <div className="mt-8 flex items-center gap-4 sm:gap-6">
              <Link
                href="#"
                className="group inline-flex items-stretch overflow-hidden rounded-lg bg-[#b7e600] text-sm font-bold uppercase tracking-[0.02em] text-[#0b0b0b] transition-colors hover:bg-[#c2f000]"
              >
                <span className="flex items-center px-5 py-3.5 sm:px-6">
                  Contact Us
                </span>
                <span className="grid w-12 place-items-center bg-white text-[#0b0b0b] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="size-4" strokeWidth={2.5} />
                </span>
              </Link>
              <ArrowDoodle className="hidden h-12 w-20 text-[#b7e600] sm:block" />
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[560px] lg:ml-auto">
            <div className="relative aspect-[6/7] overflow-hidden rounded-[18px] bg-neutral-950">
              <Image
                src="/images/workspace.jpg"
                alt="Professionals working together in a modern workspace"
                fill
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover object-center"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
