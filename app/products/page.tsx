import type { Metadata } from "next"
import { PageHero } from "@/components/page-hero"
import { products } from "@/lib/site-data"

export const metadata: Metadata = {
  title: "Products | VL Commodities",
  description:
    "Facilitating access to global petroleum and energy commodity opportunities across key regional markets.",
}

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products & Markets"
        title="Petroleum Products"
        text="Facilitating access to global petroleum and energy commodity opportunities across key regional markets."
        primary={{ label: "Request SCO", href: "/buyer-inquiry" }}
        secondary={{ label: "Speak With a Broker", href: "/contact" }}
      />

      <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((item) => (
            <div
              key={item}
              className="rounded-xl border border-border bg-card p-6 text-center transition-colors hover:border-primary/60"
            >
              <p className="font-medium">{item}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-2xl border border-border bg-card/40 p-8 md:p-10">
          <h2 className="font-heading text-2xl font-semibold md:text-3xl">
            Typical Information Required
          </h2>
          <p className="mt-4 max-w-4xl leading-relaxed text-muted-foreground">
            Product specification, quantity, delivery destination, preferred
            procedure, target price, proof of funds capability, buyer company
            profile, and required documentation such as SCO, FCO, ICPO, SPA, or
            refinery allocation details where applicable.
          </p>
        </div>
      </section>
    </>
  )
}
