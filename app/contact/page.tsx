import type { Metadata } from "next"
import { Mail, Phone, Globe } from "lucide-react"
import { PageHero } from "@/components/page-hero"
import { InquiryForm } from "@/components/inquiry-form"

export const metadata: Metadata = {
  title: "Contact | VL Commodities",
  description:
    "Contact us for fuel sourcing, supplier introductions, transaction coordination, and commodity advisory support.",
}

const details = [
  {
    icon: Mail,
    title: "Business Email",
    lines: ["taz@vlcommodities.com"],
  },
  {
    icon: Phone,
    title: "Telephone / WhatsApp",
    lines: ["+44 7377 793866"],
  },
  {
    icon: Globe,
    title: "Regions Served",
    lines: ["Middle East · Africa · Europe · Asia"],
  },
]

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact VL Commodities"
        title="Speak With Our Brokerage Team"
        text="Contact us for fuel sourcing, supplier introductions, transaction coordination, and commodity advisory support."
      />

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:py-28 lg:grid-cols-2">
        <div className="flex flex-col gap-5">
          {details.map((d) => (
            <div
              key={d.title}
              className="flex gap-4 rounded-xl border border-border bg-card p-6"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                <d.icon className="size-5" />
              </span>
              <div>
                <h3 className="font-medium">{d.title}</h3>
                <div className="mt-1 flex flex-col gap-0.5 text-sm text-muted-foreground">
                  {d.lines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <InquiryForm variant="buyer" title="Send Us a Message" />
      </section>
    </>
  )
}
