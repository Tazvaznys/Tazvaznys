import Image from "next/image"
import { Network, ShieldCheck, Building2, Clock } from "lucide-react"

const points = [
  {
    icon: Network,
    title: "Global Supplier Network",
    description:
      "Direct access to vetted refineries, traders, and suppliers across the Middle East, Europe, Asia, and the Americas.",
  },
  {
    icon: ShieldCheck,
    title: "Verified Transaction Support",
    description:
      "Every deal is structured with documentation review, procedure validation, and end-to-end transaction oversight.",
  },
  {
    icon: Building2,
    title: "Dubai-Based Brokerage",
    description:
      "Operating from a strategic global trading hub, bridging suppliers and buyers across key energy corridors.",
  },
  {
    icon: Clock,
    title: "24/7 Broker Support",
    description:
      "Dedicated brokers available around the clock to move deals forward across every time zone.",
  },
]

export function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-24 md:py-32">
      <div className="grid items-center gap-16 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <span className="text-sm font-medium uppercase tracking-widest text-primary">
            About VL Commodities
          </span>
          <h2 className="text-balance font-heading text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
            A trusted intermediary in high-stakes commodity markets
          </h2>
          <p className="text-pretty leading-relaxed text-muted-foreground">
            VL Commodities specializes in brokering physical fuel and energy
            commodities while advising clients through the complexities of
            international trade. Our role is to reduce risk, accelerate deal
            flow, and ensure every transaction is backed by verified counterparties
            and watertight processes.
          </p>

          <div className="mt-2 grid gap-6 sm:grid-cols-2">
            {points.map((p) => (
              <div key={p.title} className="flex flex-col gap-3">
                <span className="flex size-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                  <p.icon className="size-5" />
                </span>
                <h3 className="font-medium">{p.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-border lg:aspect-square">
          <Image
            src="/tanker-ship.png"
            alt="Oil tanker ship at sea during golden hour"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 grid grid-cols-3 gap-4 p-6">
            <Stat value="40+" label="Markets served" />
            <Stat value="$1B+" label="Deals facilitated" />
            <Stat value="24/7" label="Broker support" />
          </div>
        </div>
      </div>
    </section>
  )
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-lg border border-border/60 bg-card/70 p-3 backdrop-blur">
      <div className="font-heading text-2xl font-semibold text-primary">
        {value}
      </div>
      <div className="text-xs text-muted-foreground">{label}</div>
    </div>
  )
}
