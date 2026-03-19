import React from "react";
import { EvervaultCard, Icon } from "@/components/ui/evervault-card";

export function EvervaultCardDemo() {
  return (
    <div className="border border-white/10 bg-white/5 flex flex-col items-start max-w-sm mx-auto p-4 relative h-[30rem] rounded-2xl">
      <Icon className="absolute h-6 w-6 -top-3 -left-3 text-white/30" />
      <Icon className="absolute h-6 w-6 -bottom-3 -left-3 text-white/30" />
      <Icon className="absolute h-6 w-6 -top-3 -right-3 text-white/30" />
      <Icon className="absolute h-6 w-6 -bottom-3 -right-3 text-white/30" />

      <EvervaultCard text="ENCRYPTED" />

      <h2 className="text-white mt-4 text-sm font-light">
        All sensor data and visual processing happens on-device. Your facility's data never leaves Nova's localized neural net.
      </h2>
      <p className="text-sm border font-light border-white/20 rounded-full mt-4 text-white px-4 py-1">
        Air-gapped by default
      </p>
    </div>
  );
}
