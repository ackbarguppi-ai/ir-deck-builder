"use client";

import { Slide } from "@/lib/types";
import { SAFE_HARBOR_TEXT } from "@/lib/aiAssist";

export default function SafeHarborSlide({ slide, primaryColor }: { slide: Slide; primaryColor: string }) {
  return (
    <div className="flex flex-col h-full p-8">
      <h2 className="text-2xl font-bold mb-4" style={{ color: primaryColor }}>
        {slide.title || "Safe Harbor Statement"}
      </h2>
      <div className="flex-1 overflow-y-auto">
        <p className="text-xs leading-relaxed text-gray-600">
          {slide.body || SAFE_HARBOR_TEXT}
        </p>
      </div>
    </div>
  );
}
