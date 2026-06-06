import type { Metadata } from "next"
import { PageHero } from "@/components/page-hero"
import { InquiryForm } from "@/components/inquiry-form"

export const metadata: Metadata = {
  title: "Buyer Inquiry | VL Commodities",
  description:
    "For buyers, mandates, procurement teams, and intermediaries seeking verified petroleum product supply.",
}

const reviewPoints = [
  "Product and specification required",
  "Monthly or spot volume",
  "Destination port or country",
  "Preferred transaction procedure",
  "Payment instrument and readiness",
  "Buyer company profile and authority",
]

export default function BuyerInquiryPage() {
  return (
    <>
      <PageHero
        eyebrow="Buyer Desk"
        title="Submit a Fuel Requirement"
        text="For buyers, mandates, procurement teams, and intermediaries seeking verified petroleum product supply."
        primary={{ label: "Contact a Broker", href: "/contact" }}
        secondary={{ label: "View Products", href: "/products" }}
      />

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:py-28 lg:grid-cols-2">
        <div>
          <h2 className="font-heading text-3xl font-semibold md:text-4xl">
            Buyer Information We Review
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Provide as much detail as possible so our brokerage can match you
            with the right verified supply quickly.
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

        <InquiryForm variant="buyer" title="Request SCO / Submit Requirement" />
      </section>
    </>
  )
}
