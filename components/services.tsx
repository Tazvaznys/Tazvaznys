import { Fuel, LineChart, FileCheck2, Handshake, Ship, Scale } from "lucide-react"

const services = [
  {
    icon: Fuel,
    title: "Fuel Brokerage",
    description:
      "Brokering diesel, jet fuel, gasoline, LNG, and crude between verified suppliers and end buyers.",
  },
  {
    icon: LineChart,
    title: "Commodity Consultancy",
    description:
      "Market intelligence, pricing strategy, and advisory to help you trade with confidence.",
  },
  {
    icon: FileCheck2,
    title: "Transaction Structuring",
    description:
      "Procedure validation, documentation review, and deal structuring that protects all parties.",
  },
  {
    icon: Handshake,
    title: "Counterparty Vetting",
    description:
      "Rigorous due diligence on suppliers and buyers to eliminate fraud and dead-end deals.",
  },
  {
    icon: Ship,
    title: "Logistics Coordination",
    description:
      "Support across shipping, inspection, and delivery terms for seamless physical movement.",
  },
  {
    icon: Scale,
    title: "Compliance Advisory",
    description:
      "Guidance on sanctions, KYC, and regulatory requirements across jurisdictions.",
  },
]

export function Services() {
  return (
    <section id="services" className="border-y border-border bg-card/30">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="flex max-w-2xl flex-col gap-4">
          <span className="text-sm font-medium uppercase tracking-widest text-primary">
            Our Services
          </span>
          <h2 className="text-balance font-heading text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
            End-to-end support across the commodity trade lifecycle
          </h2>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div
              key={s.title}
              className="group flex flex-col gap-4 bg-card p-8 transition-colors hover:bg-secondary"
            >
              <span className="flex size-11 items-center justify-center rounded-md bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <s.icon className="size-5" />
              </span>
              <h3 className="text-lg font-medium">{s.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
