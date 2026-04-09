"use client";

import { Slide } from "@/lib/types";

export default function GuidanceOutlookSlide({ slide, primaryColor }: { slide: Slide; primaryColor: string }) {
  return (
    <div className="flex flex-col h-full p-8">
      <h2 className="text-2xl font-bold mb-6" style={{ color: primaryColor }}>
        {slide.title || "Guidance & Outlook"}
      </h2>
      <div className="flex-1 space-y-3">
        {(slide.bullets || []).map((item, i) => (
          <div key={i} className="bg-gray-50 rounded-lg px-5 py-3 flex items-center">
            <span className="text-gray-700">{item}</span>
          </div>
        ))}
        {(slide.metrics || []).map((m, i) => (
          <div key={`m${i}`} className="bg-gray-50 rounded-lg px-5 py-3 flex items-center justify-between">
            <span className="text-gray-700">{m.label}</span>
            <span className="font-bold text-gray-900">{m.value}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg px-4 py-2">
        <p className="text-xs text-yellow-800">⚠️ Forward-Looking Statements: See Safe Harbor slide.</p>
      </div>
    </div>
  );
}
