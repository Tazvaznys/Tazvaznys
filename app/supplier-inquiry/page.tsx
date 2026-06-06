import type { Metadata } from "next"
import { PageHero } from "@/components/page-hero"
import { InquiryForm } from "@/components/inquiry-form"

export const metadata: Metadata = {
  title: "Supplier Inquiry | VL Commodities",
  description:
    "For suppliers, seller mandates, refinery contacts, and allocation holders seeking qualified buyer introductions.",
}

const reviewPoints = [
  "Product and available quantity",
  "Origin and loading port",
  "Seller procedure and commercial terms",
  "Available documents and verification path",
  "Mandate status or direct seller authority",
  "Past performance or supply capability",
]

export default function SupplierInquiryPage() {
  return (
    <>
      <PageHero
        eyebrow="Supplier Desk"
        title="Register Supply Availability"
        text="For suppliers, seller mandates, refinery contacts, and allocation holders seeking qualified buyer introductions."
        primary={{ label: "Submit Supply", href: "/supplier-inquiry" }}
        secondary={{ label: "Compliance", href: "/compliance" }}
      />

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:py-28 lg:grid-cols-2">
        <div>
          <h2 className="font-heading text-3xl font-semibold md:text-4xl">
            Supplier Information We Review
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Share your supply position and verification path so we can connect
            you with credible, ready-to-close buyers.
          </p>
          <div className="mt-8 flex flex-col gap-3">
            {reviewPoints.map((item, i) => (
              <div
                key={item}
                className="flex items-center gap-4 rounded-xl border border-border bg-card p-5"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary/10 font-heading text-sm font-semibold text-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-sm leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <InquiryForm variant="supplier" />
      </section>
    </>
  )
}
