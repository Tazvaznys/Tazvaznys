import Link from "next/link"
import { Droplets, PackageCheck, ShieldCheck, ArrowRight } from "lucide-react"

const pathways = [
  {
    icon: Droplets,
    label: "I Need Fuel",
    title: "Source verified supply",
    description:
      "Tell us your product, volume, and destination. We match you with vetted suppliers and structure a secure deal.",
    cta: "Start a buy request",
    href: "/buyer-inquiry",
  },
  {
    icon: PackageCheck,
    label: "I Have Supply",
    title: "Reach qualified buyers",
    description:
      "List your available product and let our brokerage connect you with credible, ready-to-close buyers worldwide.",
    cta: "Submit your offer",
    href: "/supplier-inquiry",
  },
  {
    icon: ShieldCheck,
    label: "Compliance First",
    title: "Trade with confidence",
    description:
      "Every pathway runs through KYC, documentation review, and counterparty vetting before a deal moves forward.",
    cta: "Review our process",
    href: "/compliance",
  },
]

export function Pathways() {
  return (
    <section id="pathways" className="mx-auto max-w-7xl px-6 py-24 md:py-32">
      <div className="flex max-w-2xl flex-col gap-4">
        <span className="text-sm font-medium uppercase tracking-widest text-primary">
          Fast Deal Pathways
        </span>
        <h2 className="text-balance font-heading text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
          Choose your route to a closed deal
        </h2>
        <p className="text-pretty leading-relaxed text-muted-foreground">
          Whether you&apos;re sourcing product, moving supply, or prioritizing
          compliance, we have a dedicated pathway to get you moving.
        </p>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {pathways.map((p, i) => (
          <div
            key={p.label}
            className="group relative flex flex-col gap-5 overflow-hidden rounded-xl border border-border bg-card p-8 transition-colors hover:border-primary/60"
          >
            <span className="absolute right-6 top-6 font-heading text-5xl font-semibold text-secondary">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="flex size-12 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <p.icon className="size-6" />
            </span>
            <div className="flex flex-col gap-2">
              <span className="text-sm font-medium text-primary">{p.label}</span>
              <h3 className="text-xl font-medium">{p.title}</h3>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {p.description}
            </p>
            <Link
              href={p.href}
              className="mt-auto inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-primary"
            >
              {p.cta}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        ))}
      </div>
    </section>
  )
}
