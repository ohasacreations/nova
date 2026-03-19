import { motion } from "framer-motion"
import { Check, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface BenefitProps {
  text: string
  checked: boolean
}

const Benefit = ({ text, checked }: BenefitProps) => {
  return (
    <div className="flex items-center gap-3">
      {checked ? (
        <span className="grid size-4 place-content-center rounded-full bg-white/10 text-sm text-white">
          <Check className="size-3" />
        </span>
      ) : (
        <span className="grid size-4 place-content-center rounded-full bg-white/5 text-sm text-neutral-500">
          <X className="size-3" />
        </span>
      )}
      <span className="text-sm text-neutral-300">{text}</span>
    </div>
  )
}

interface PricingCardProps {
  tier: string
  price: string
  bestFor: string
  CTA: string
  benefits: Array<{ text: string; checked: boolean }>
  className?: string
}

export const PricingCard = ({
  tier,
  price,
  bestFor,
  CTA,
  benefits,
  className,
}: PricingCardProps) => {
  return (
    <motion.div
      initial={{ filter: "blur(2px)" }}
      whileInView={{ filter: "blur(0px)" }}
      transition={{ duration: 0.5, ease: "easeInOut", delay: 0.25 }}
    >
      <Card
        className={cn(
          "relative h-full w-full overflow-hidden border",
          "border-white/10 bg-white/5 rounded-2xl",
          "p-6",
          className,
        )}
      >
        <div className="flex flex-col items-center border-b pb-6 border-white/10">
          <span className="mb-6 inline-block text-white font-medium">
            {tier}
          </span>
          <span className="mb-3 inline-block text-4xl font-bold text-white tracking-tight">
            {price}
          </span>
          <span className="text-neutral-400 text-center">
            {bestFor}
          </span>
        </div>
        <div className="space-y-4 py-9">
          {benefits.map((benefit, index) => (
            <Benefit key={index} {...benefit} />
          ))}
        </div>
        <Button
          className={cn(
            "w-full rounded-xl transition-colors",
            tier === "Pro" 
              ? "bg-white text-black hover:bg-neutral-200" 
              : "bg-white/5 text-white hover:bg-white/10"
          )}
          variant="ghost"
        >
          {CTA}
        </Button>
      </Card>
    </motion.div>
  )
}
