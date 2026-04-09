"use client";

import { Slide } from "@/lib/types";

export default function ProductUpdateSlide({ slide, primaryColor }: { slide: Slide; primaryColor: string }) {
  return (
    <div className="flex flex-col h-full p-8">
      <h2 className="text-2xl font-bold mb-1" style={{ color: primaryColor }}>
        {slide.title || "Product Update"}
      </h2>
      {slide.subtitle && <p className="text-sm text-gray-500 mb-4">{slide.subtitle}</p>}
      <div className="flex-1 grid grid-cols-2 gap-6">
        <div className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
          {slide.body || "Product update details go here."}
        </div>
        <div className="space-y-3">
          {(slide.bullets || []).map((b, i) => (
            <div key={i} className="flex items-start gap-2">
              <span className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: primaryColor }} />
              <span className="text-sm text-gray-700">{b}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
