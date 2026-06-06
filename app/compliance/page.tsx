import type { Metadata } from "next"
import {
  ScanSearch,
  ShieldAlert,
  FileCheck2,
  GitCompareArrows,
  UserCheck,
  Lock,
} from "lucide-react"
import { PageHero } from "@/components/page-hero"

export const metadata: Metadata = {
  title: "Compliance | VL Commodities",
  description:
    "Fuel transactions require strong documentation, verified authority, sanctions awareness, and clear commercial procedures.",
}

const standards = [
  {
    icon: ScanSearch,
    title: "KYC / KYB Review",
    text: "Identity and business verification on every counterparty before introductions proceed.",
  },
  {
    icon: ShieldAlert,
    title: "Sanctions Awareness",
    text: "Screening against applicable sanctions and watchlists across relevant jurisdictions.",
  },
  {
    icon: FileCheck2,
    title: "Document Verification",
    text: "Review of SCO, FCO, SPA, refinery letters, and supporting transaction documentation.",
  },
  {
    icon: GitCompareArrows,
    title: "Procedure Alignment",
    text: "Confirming buyer and seller procedures are compatible before time is invested.",
  },
  {
    icon: UserCheck,
    title: "Commercial Authority Checks",
    text: "Validating mandate status and the authority of parties to transact.",
  },
  {
    icon: Lock,
    title: "Confidential Handling",
    text: "Sensitive commercial information is handled discreetly throughout the process.",
  },
]

export default function CompliancePage() {
  return (
    <>
      <PageHero
        eyebrow="Compliance & Due Diligence"
        title="Professional Transaction Standards"
        text="Fuel transactions require strong documentation, verified authority, sanctions awareness, and clear commercial procedures."
        primary={{ label: "Submit Inquiry", href: "/buyer-inquiry" }}
        secondary={{ label: "Contact Us", href: "/contact" }}
      />

      <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="rounded-2xl border border-border bg-card p-8 md:p-10">
          <h2 className="font-heading text-2xl font-semibold md:text-3xl">
            Intermediary Notice
          </h2>
          <p className="mt-4 max-w-4xl leading-relaxed text-foreground">
            VL Commodities acts as an independent fuel brokerage, commodity
            consultancy, and transaction facilitation firm.
          </p>
          <p className="mt-4 max-w-4xl leading-relaxed text-muted-foreground">
            VL Commodities does not take title ownership of petroleum products
            unless otherwise contractually agreed in writing. All transactions
            remain subject to buyer and seller due diligence, compliance checks,
            documentation review, sanctions screening, and mutually agreed
            commercial procedures.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {standards.map((s) => (
            <div
              key={s.title}
              className="flex flex-col gap-4 rounded-xl border border-border bg-card p-7"
            >
              <span className="flex size-11 items-center justify-center rounded-md bg-primary/10 text-primary">
                <s.icon className="size-5" />
              </span>
              <h3 className="text-lg font-medium">{s.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {s.text}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
