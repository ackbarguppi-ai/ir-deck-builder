"use client";

import { Slide } from "@/lib/types";

export default function StrategicPrioritiesSlide({ slide, primaryColor }: { slide: Slide; primaryColor: string }) {
  const items = slide.bullets || [];
  return (
    <div className="flex flex-col h-full p-8">
      <h2 className="text-2xl font-bold mb-6" style={{ color: primaryColor }}>
        {slide.title || "Strategic Priorities"}
      </h2>
      <div className="space-y-5 flex-1">
        {items.map((item, i) => {
          const parts = item.split(": ");
          const title = parts[0];
          const desc = parts.length > 1 ? parts.slice(1).join(": ") : "";
          return (
            <div key={i} className="flex items-start gap-4">
              <span
                className="w-10 h-10 rounded-full flex items-center justify-center text-white text-lg font-bold shrink-0"
                style={{ backgroundColor: primaryColor }}
              >
                {i + 1}
              </span>
              <div>
                <p className="font-bold text-gray-900">{title}</p>
                {desc && <p className="text-sm text-gray-600 mt-1">{desc}</p>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
