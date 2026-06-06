import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

type HeroAction = {
  label: string
  href: string
}

export function PageHero({
  eyebrow,
  title,
  text,
  primary,
  secondary,
}: {
  eyebrow: string
  title: string
  text: string
  primary?: HeroAction
  secondary?: HeroAction
}) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_120%_at_15%_0%,oklch(0.78_0.15_75/0.12),transparent_60%)]"
      />
      <div className="relative mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-primary">
            {eyebrow}
          </p>
          <h1 className="text-balance font-heading text-4xl font-semibold leading-[1.1] tracking-tight md:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            {text}
          </p>

          {(primary || secondary) && (
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {primary && (
                <Button
                  size="lg"
                  className="font-medium"
                  nativeButton={false}
                  render={
                    <Link href={primary.href}>
                      {primary.label}
                      <ArrowRight className="size-4" />
                    </Link>
                  }
                />
              )}
              {secondary && (
                <Button
                  size="lg"
                  variant="outline"
                  className="border-border bg-card/40 font-medium hover:bg-card"
                  nativeButton={false}
                  render={<Link href={secondary.href}>{secondary.label}</Link>}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
