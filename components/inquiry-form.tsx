"use client"

import type React from "react"
import { useState } from "react"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { products } from "@/lib/site-data"

const inputClass =
  "h-11 w-full rounded-lg border border-input bg-secondary/40 px-4 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40"

const RECIPIENT_EMAIL = "taz@vlcommodities.com"

function ProductSelect() {
  return (
    <select
      name="Product Interest"
      defaultValue=""
      className={`${inputClass} text-muted-foreground`}
      aria-label="Product interest"
    >
      <option value="" disabled>
        Product Interest
      </option>
      {products.map((product) => (
        <option key={product} value={product}>
          {product}
        </option>
      ))}
      <option>Other Petroleum Product</option>
    </select>
  )
}

export function InquiryForm({
  variant,
  title,
}: {
  variant: "buyer" | "supplier"
  title?: string
}) {
  const [submitted, setSubmitted] = useState(false)
  const isBuyer = variant === "buyer"

  const heading =
    title ?? (isBuyer ? "Fuel Deal Inquiry Form" : "Supplier / Mandate Inquiry Form")

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
      <h3 className="mb-6 font-heading text-2xl font-semibold">{heading}</h3>

      {submitted ? (
        <div className="flex min-h-80 flex-col items-center justify-center gap-4 text-center">
          <CheckCircle2 className="size-12 text-primary" />
          <h4 className="font-heading text-xl font-semibold">Inquiry received</h4>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            Thank you. A VL Commodities broker will review your details and reach
            out, typically within one business day.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input className={inputClass} placeholder="Full Name" required />
          <input className={inputClass} placeholder="Company Name" />
          <input
            className={inputClass}
            type="email"
            placeholder="Email Address"
            required
          />
          <input className={inputClass} placeholder="Phone / WhatsApp Number" />
          <ProductSelect />

          {isBuyer ? (
            <>
              <input className={inputClass} placeholder="Required Monthly Volume" />
              <input
                className={inputClass}
                placeholder="Destination Port / Country"
              />
              <select
                defaultValue=""
                className={`${inputClass} text-muted-foreground`}
                aria-label="Payment preference"
              >
                <option value="" disabled>
                  Payment Preference
                </option>
                <option>SBLC</option>
                <option>DLC</option>
                <option>MT103</option>
                <option>Escrow</option>
                <option>To Be Agreed</option>
              </select>
            </>
          ) : (
            <>
              <input className={inputClass} placeholder="Available Monthly Volume" />
              <input className={inputClass} placeholder="Origin / Loading Port" />
              <input
                className={inputClass}
                placeholder="Documents Available (SCO, FCO, TSA, SGS, refinery letter)"
              />
            </>
          )}

          <textarea
            className={`${inputClass} min-h-32 py-3`}
            placeholder={
              isBuyer
                ? "Tell us about your requirement, procedure, target price, payment terms, or available supply."
                : "Tell us about your supply, seller procedure, pricing, delivery terms, and mandate status."
            }
          />

          <Button type="submit" size="lg" className="mt-1 w-full font-medium">
            {isBuyer ? "Submit Inquiry" : "Submit Supplier Inquiry"}
            <ArrowRight className="size-4" />
          </Button>
        </form>
      )}
    </div>
  )
}
