import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Globe, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <Image
        src="/hero-fuel.png"
        alt="Aerial view of an oil and fuel storage tank farm at dusk"
        fill
        priority
        className="absolute inset-0 -z-10 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/90 to-background/40" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-transparent to-background/60" />

      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 pb-24 pt-40 md:pb-32 md:pt-52">
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur">
          <MapPin className="size-3.5 text-primary" />
          Headquartered in Dubai, U.A.E.
        </div>

        <h1 className="max-w-3xl text-pretty font-heading text-4xl font-semibold leading-[1.1] tracking-tight md:text-6xl lg:text-7xl">
          International Fuel Brokerage &amp;{" "}
          <span className="text-primary">Commodity Consultancy</span>
        </h1>

        <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
          We connect verified suppliers and buyers across global energy markets
          with secure, compliant, and fully supported transaction pathways.
        </p>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            size="lg"
            className="font-medium"
            nativeButton={false}
            render={
              <Link href="/contact">
                Request Consultation
                <ArrowRight className="size-4" />
              </Link>
            }
          />
          <Button
            size="lg"
            variant="outline"
            className="border-border bg-card/40 font-medium backdrop-blur hover:bg-card"
            nativeButton={false}
            render={<Link href="/services">View Services</Link>}
          />
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
          <span className="flex items-center gap-2">
            <Globe className="size-4 text-primary" />
            Global supplier network
          </span>
          <span className="hidden h-4 w-px bg-border sm:block" />
          <span>Verified transaction support</span>
          <span className="hidden h-4 w-px bg-border sm:block" />
          <span>24/7 broker availability</span>
        </div>
      </div>
    </section>
  )
}
