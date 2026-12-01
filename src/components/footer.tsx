import Link from "next/link"
import { Mail, MapPin, Phone } from "lucide-react"

import { LogoMark } from "@/components/logo"
import { Separator } from "@/components/ui/separator"

const lime = "#a4e80c"

const footerColumns = [
  {
    title: "Workspace",
    links: ["Hot Desk Access", "Dedicated Desk", "Private Office Room", "Conference Room"],
  },
  {
    title: "Resource",
    links: ["Product", "Services", "About Us", "Benefits"],
  },
  {
    title: "Quick Link",
    links: ["Features", "Pricing Plan", "Best Program", "Press Kit"],
  },
  {
    title: "Company",
    links: ["About", "Team Member", "Review", "Latest News"],
  },
]

function ContactItem({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Phone
  label: string
  value: string
}) {
  return (
    <div className="flex items-center gap-3.5">
      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/10">
        <Icon className="size-5" strokeWidth={1.8} />
      </span>
      <div>
        <p className="text-[13px] text-white/70">{label}</p>
        <p className="text-[15px] font-semibold text-white">{value}</p>
      </div>
    </div>
  )
}

function FooterContours() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 620 500"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      className="pointer-events-none absolute bottom-0 left-0 hidden h-[340px] w-[540px] text-white/[0.05] sm:block"
    >
      {Array.from({ length: 15 }).map((_, index) => (
        <ellipse
          key={index}
          cx="110"
          cy="430"
          rx={80 + index * 30}
          ry={55 + index * 26}
          transform="rotate(-18 110 430)"
        />
      ))}
    </svg>
  )
}

export function Footer() {
  return (
    <footer className="w-full bg-white px-2 pb-2 sm:px-3 sm:pb-3">
      <div className="relative mx-auto w-full max-w-[1900px] overflow-hidden rounded-[20px] bg-[#0b242b] text-white">
        <div className="bg-[#123a3b]">
          <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-8 px-6 py-8 sm:px-10 lg:flex-row lg:items-center lg:justify-between">
            <Link href="/" className="flex items-center gap-2.5">
              <LogoMark className="size-10" />
              <span className="text-[28px] font-bold tracking-[-0.04em] text-white">
                Deskly
              </span>
            </Link>

            <div className="flex flex-col gap-6 sm:flex-row sm:gap-16">
              <ContactItem
                icon={Phone}
                label="Call Us:"
                value="+1-2345-2345-54"
              />
              <ContactItem
                icon={Mail}
                label="Email Us:"
                value="info@help.com"
              />
            </div>
          </div>
        </div>

        <div className="relative">
          <FooterContours />

          <span
            aria-hidden="true"
            className="absolute right-0 top-1/2 hidden size-3 -translate-y-1/2 translate-x-1/2 rounded-full lg:block"
            style={{ backgroundColor: lime }}
          />

          <div className="relative z-10 mx-auto grid w-full max-w-[1180px] grid-cols-1 gap-10 px-6 py-14 sm:px-10 lg:grid-cols-[360px_1px_minmax(0,1fr)] lg:gap-x-5">
            <div>
              <h2 className="text-2xl font-semibold tracking-[-0.01em]">
                About Us
              </h2>
              <p className="mt-4 max-w-[300px] text-[15px] leading-7 text-white/60">
                We provide a modern, comfortable, & productivity-focused
                co-working environment for freelancers
              </p>

              <div className="mt-8 space-y-6">
                <div className="flex items-start gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white/10 ring-1 ring-white/10">
                    <MapPin className="size-5" strokeWidth={1.8} />
                  </span>
                  <div>
                    <p className="text-lg font-semibold">Locations</p>
                    <p className="mt-1 text-[14px] leading-6 text-white/60">
                      55 Main Street, 2nd block
                      <br />
                      Malborne, Australia
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white/10 ring-1 ring-white/10">
                    <Phone className="size-5" strokeWidth={1.8} />
                  </span>
                  <div>
                    <p className="text-lg font-semibold">Contact</p>
                    <p className="mt-1 text-[14px] leading-6 text-white/60">
                      support@gmail.com
                      <br />
                      +880 (123) 456 88
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <Separator
              orientation="vertical"
              className="hidden bg-white/10 lg:block"
            />

            <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
              {footerColumns.map((column) => (
                <div key={column.title}>
                  <h3 className="text-lg font-medium">{column.title}</h3>
                  <ul className="mt-5 space-y-3.5">
                    {column.links.map((link) => (
                      <li key={link}>
                        <Link
                          href="#"
                          className="text-[14px] text-white/60 transition-colors hover:text-white"
                        >
                          {link}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        <Separator className="bg-white/10" />

        <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-3 px-6 py-6 text-[13px] text-white/50 sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <p>© 2026 Deskly. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href="#" className="transition-colors hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
