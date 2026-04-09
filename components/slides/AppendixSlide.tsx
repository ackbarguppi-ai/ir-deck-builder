"use client";

import { Slide } from "@/lib/types";

export default function AppendixSlide({ slide, primaryColor }: { slide: Slide; primaryColor: string }) {
  return (
    <div className="flex flex-col h-full p-8">
      <h2 className="text-2xl font-bold mb-6" style={{ color: primaryColor }}>
        {slide.title || "Appendix"}
      </h2>
      <div className="flex-1 text-sm text-gray-600 leading-relaxed whitespace-pre-wrap">
        {slide.body || "Supplemental materials and data."}
      </div>
    </div>
  );
}
