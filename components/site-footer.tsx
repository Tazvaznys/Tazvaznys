import Link from "next/link"
import { Flame } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="flex flex-col gap-4 md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex size-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <Flame className="size-5" />
              </span>
              <span className="text-lg font-semibold tracking-tight">
                VL<span className="text-primary"> Commodities</span>
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              International fuel brokerage and commodity consultancy based in
              Dubai, built on verified networks and compliant transactions.
            </p>
          </div>

          <FooterCol
            title="Company"
            links={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: "Products", href: "/products" },
              { label: "Compliance", href: "/compliance" },
            ]}
          />
          <FooterCol
            title="Deal Desk"
            links={[
              { label: "Buyer Inquiry", href: "/buyer-inquiry" },
              { label: "Supplier Inquiry", href: "/supplier-inquiry" },
              { label: "Contact", href: "/contact" },
            ]}
          />
          <FooterCol
            title="Contact"
            links={[
              { label: "taz@vlcommodities.com", href: "mailto:taz@vlcommodities.com" },
              { label: "+44 7377 793866", href: "tel:+447377793866" },
            ]}
          />
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} VL Commodities. All rights reserved.</p>
          <p className="max-w-xl text-xs leading-relaxed">
            VL Commodities acts solely as an intermediary and does not provide
            financial advice. All transactions are subject to due diligence and
            applicable regulations.
          </p>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({
  title,
  links,
}: {
  title: string
  links: { label: string; href: string }[]
}) {
  return (
    <div className="flex flex-col gap-4">
      <h4 className="text-sm font-medium">{title}</h4>
      <ul className="flex flex-col gap-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
