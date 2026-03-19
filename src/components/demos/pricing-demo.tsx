import { PricingCard } from "@/components/ui/dark-gradient-pricing"

export function PricingDemo() {
  return (
    <section className="relative overflow-hidden">
      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            Pricing
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto md:text-lg">
            From research labs to global supply chains, there's a Nova plan for you.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <PricingCard
            tier="Developer Kit"
            price="$15,000"
            bestFor="Best for research labs"
            CTA="Pre-order now"
            benefits={[
              { text: "1 Nova Unit", checked: true },
              { text: "Basic SDK Access", checked: true },
              { text: "Simulation Environment", checked: true },
              { text: "Community Support", checked: true },
              { text: "Fleet Management", checked: false },
              { text: "Hardware Warranty", checked: false },
            ]}
          />
          <PricingCard
            tier="Enterprise Fleet"
            price="$25,000/unit"
            bestFor="Best for factories & warehouses"
            CTA="Contact Sales"
            benefits={[
              { text: "Multiple Nova Units", checked: true },
              { text: "Full API & SDK Access", checked: true },
              { text: "Fleet Management Dashboard", checked: true },
              { text: "Custom Task Training", checked: true },
              { text: "24/7 Priority Support", checked: true },
              { text: "3-Year Hardware Warranty", checked: true },
            ]}
          />
          <PricingCard
            tier="Labor as a Service"
            price="$5/hour"
            bestFor="Best for scalable operations"
            CTA="Join Waitlist"
            benefits={[
              { text: "Zero Upfront Cost", checked: true },
              { text: "Pay Per Hour of Labor", checked: true },
              { text: "Automatic Hardware Upgrades", checked: true },
              { text: "Maintenance Included", checked: true },
              { text: "24/7 Priority Support", checked: true },
              { text: "Flexible Scaling", checked: true },
            ]}
          />
        </div>
      </div>
    </section>
  )
}
