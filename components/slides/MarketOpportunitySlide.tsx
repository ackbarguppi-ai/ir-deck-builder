"use client";

import { Slide } from "@/lib/types";

export default function MarketOpportunitySlide({ slide, primaryColor }: { slide: Slide; primaryColor: string }) {
  const items = slide.bullets || ["TAM: $50B", "SAM: $18B", "SOM: $4.5B"];
  return (
    <div className="flex flex-col h-full p-8">
      <h2 className="text-2xl font-bold mb-6" style={{ color: primaryColor }}>
        {slide.title || "Market Opportunity"}
      </h2>
      <div className="flex-1 flex items-center justify-center gap-8">
        {items.slice(0, 3).map((item, i) => {
          const parts = item.split(": ");
          const label = parts[0] || "";
          const value = parts[1] || "";
          const sizes = ["w-44 h-44", "w-36 h-36", "w-28 h-28"];
          return (
            <div
              key={i}
              className={`${sizes[i]} rounded-full flex flex-col items-center justify-center text-white`}
              style={{ backgroundColor: i === 0 ? primaryColor : i === 1 ? `${primaryColor}cc` : `${primaryColor}88` }}
            >
              <p className="text-xs font-semibold uppercase tracking-wide opacity-80">{label}</p>
              <p className="text-xl font-bold">{value}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
