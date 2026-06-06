import type { Metadata } from "next"
import { PageHero } from "@/components/page-hero"
import { Services } from "@/components/services"

export const metadata: Metadata = {
  title: "Services | VL Commodities",
  description:
    "Strategic brokerage and commodity consulting solutions tailored to the global fuel market.",
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Brokerage & Advisory"
        title="Our Services"
        text="Strategic brokerage and commodity consulting solutions tailored to the global fuel market, from sourcing to settlement."
        primary={{ label: "Submit Buyer Inquiry", href: "/buyer-inquiry" }}
        secondary={{ label: "Supplier Inquiry", href: "/supplier-inquiry" }}
      />
      <Services />
    </>
  )
}
