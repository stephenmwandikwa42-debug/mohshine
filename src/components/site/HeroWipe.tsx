import { MoveHorizontal } from "lucide-react";
import { useState } from "react";

import { heroImages } from "@/lib/images";

/** The homepage photo behind misted glass. Visitors drag the blade to wipe it clear. */
export function HeroWipe() {
  const [clear, setClear] = useState(62);

  return (
    <div className="relative h-[46svh] min-h-80 overflow-hidden bg-secondary lg:h-[54svh] lg:max-h-[40rem]">
      <img
        src={heroImages.cleaning.src}
        alt={heroImages.cleaning.alt}
        width={1600}
        height={1000}
        fetchPriority="high"
        className="absolute inset-0 size-full object-cover object-[50%_62%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#c3ccd0]/45 backdrop-blur-[9px] backdrop-brightness-[.82] backdrop-saturate-[.35]"
        style={{ clipPath: `inset(0 0 0 ${clear}%)` }}
      />
      <input
        type="range"
        min={0}
        max={100}
        value={clear}
        onChange={(event) => setClear(Number(event.target.value))}
        aria-label="Wipe the glass clean"
        aria-valuetext={`${clear}% clean`}
        className="wipe-range z-10"
      />
      {/* Squeegee blade */}
      <div
        aria-hidden="true"
        className="wipe-handle pointer-events-none absolute inset-y-0 w-2 -translate-x-1/2 bg-primary-dark"
        style={{ left: `${clear}%` }}
      >
        <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-md bg-primary-dark text-white">
          <MoveHorizontal className="size-6" />
        </span>
      </div>
    </div>
  );
}
