'use client'

import { SplineScene } from "@/components/ui/splite";
import { Card } from "@/components/ui/card"
import { Spotlight } from "@/components/ui/spotlight"
 
export function SplineSceneBasic() {
  return (
    <div className="w-full min-h-[80vh] bg-black relative overflow-hidden flex items-center">
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20"
        fill="white"
      />
      
      <div className="flex w-full min-h-[80vh] max-w-7xl mx-auto px-4 md:px-8">
        {/* Left content */}
        <div className="flex-1 relative z-10 flex flex-col justify-center">
          <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 tracking-tight">
            Meet Nova.
          </h1>
          <p className="mt-6 text-neutral-400 max-w-lg text-lg">
            The world's most advanced general-purpose humanoid robot. Designed to take on dangerous, repetitive, and boring tasks so humans don't have to.
          </p>
        </div>

        {/* Right content */}
        <div className="flex-1 relative">
          <SplineScene 
            scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
            className="w-full h-full"
          />
        </div>
      </div>
    </div>
  )
}
