/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SplineSceneBasic } from "./components/demos/splite-demo";
import { EvervaultCardDemo } from "./components/demos/evervault-card-demo";
import { GlowingEffectDemo } from "./components/demos/glowing-effect-demo";
import { RadialOrbitalTimelineDemo } from "./components/demos/radial-orbital-timeline-demo";
import { TestimonialsSectionDemo } from "./components/demos/testimonials-demo";
import { PricingDemo } from "./components/demos/pricing-demo";
import { BentoGridDemo } from "./components/demos/bento-grid-demo";
import { WorldMapDemo } from "./components/demos/world-map-demo";
import HoverGradientNavBar from "./components/ui/hover-gradient-nav-bar";
import StellarCardGallerySingle from "./components/ui/3d-image-gallery";
import ContactDemo from "./components/demos/contact-demo";

export default function App() {
  return (
    <div className="bg-black min-h-screen text-white pb-24 dark font-sans selection:bg-white/30">
      <HoverGradientNavBar />
      
      <div className="flex flex-col gap-24 md:gap-32">
        {/* Hero - Full width */}
        <section className="w-full">
          <SplineSceneBasic />
        </section>

        {/* Standard Container for most sections */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 w-full flex flex-col gap-24 md:gap-32">
          
          <section className="flex flex-col items-center gap-12">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">Neural Privacy Core</h2>
              <p className="text-neutral-400 max-w-2xl mx-auto">Military-grade encryption for on-device processing.</p>
            </div>
            <EvervaultCardDemo />
          </section>

          <section className="flex flex-col gap-12">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">Engineered for the Real World</h2>
              <p className="text-neutral-400 max-w-2xl mx-auto">Human-like dexterity meets superhuman compute.</p>
            </div>
            <GlowingEffectDemo />
          </section>

          <section className="flex flex-col gap-12">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">Path to Autonomy</h2>
              <p className="text-neutral-400 max-w-2xl mx-auto">Our milestones towards general artificial intelligence.</p>
            </div>
            <RadialOrbitalTimelineDemo />
          </section>

          <section>
            <TestimonialsSectionDemo />
          </section>

          <section>
            <PricingDemo />
          </section>

          <section className="flex flex-col gap-12">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">Fleet Architecture</h2>
              <p className="text-neutral-400 max-w-2xl mx-auto">The nervous system powering thousands of deployed units.</p>
            </div>
            <BentoGridDemo />
          </section>

          <section>
            <WorldMapDemo />
          </section>
        </div>

        {/* Immersive 3D Gallery - Full width */}
        <section className="w-full">
          <StellarCardGallerySingle />
        </section>

        {/* Contact - Standard Container */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 w-full">
          <ContactDemo />
        </div>
      </div>
    </div>
  );
}
