import { TestimonialsSection } from "@/components/blocks/testimonials-with-marquee"


const testimonials = [
  {
    author: {
      name: "Sarah Jenkins",
      handle: "VP Manufacturing @ AutoCorp",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face"
    },
    text: "Nova increased our line efficiency by 40% while taking over the most ergonomically challenging tasks. It's a game-changer.",
    href: "#"
  },
  {
    author: {
      name: "Dr. Alan Turing",
      handle: "Research Lead @ MIT",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
    },
    text: "The zero-shot learning capabilities are unlike anything we've seen in embodied AI. It generalizes tasks with human-like intuition.",
    href: "#"
  },
  {
    author: {
      name: "Marcus Chen",
      handle: "Logistics Director @ PrimeShip",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face"
    },
    text: "It seamlessly integrated into our existing warehouse workflow within 48 hours. No facility retrofitting required."
  }
]

export function TestimonialsSectionDemo() {
  return (
    <TestimonialsSection
      title="Trusted by industry leaders"
      description="Join the world's most innovative companies who are deploying Nova today."
      testimonials={testimonials}
    />
  )
}
