"use client";

import { Slide } from "@/lib/types";

export default function FinancialHighlightsSlide({ slide, primaryColor }: { slide: Slide; primaryColor: string }) {
  const metrics = slide.metrics || [];
  return (
    <div className="flex flex-col h-full p-8">
      <h2 className="text-2xl font-bold mb-6" style={{ color: primaryColor }}>
        {slide.title || "Financial Highlights"}
      </h2>
      {slide.isNonGAAP && (
        <span className="inline-block mb-4 px-2 py-1 bg-orange-100 text-orange-800 text-xs font-semibold rounded w-fit">Non-GAAP</span>
      )}
      <div className="grid grid-cols-2 gap-4 flex-1">
        {metrics.slice(0, 4).map((m, i) => (
          <div key={i} className="bg-gray-50 rounded-lg p-5 flex flex-col justify-center">
            <p className="text-sm text-gray-500 mb-1">{m.label}</p>
            <p className="text-3xl font-bold text-gray-900">{m.value}</p>
            <span className={`text-sm font-medium mt-1 ${m.positive ? "text-green-600" : "text-red-600"}`}>
              {m.change}
            </span>
            {m.footnote && <p className="text-xs text-gray-400 mt-1">{m.footnote}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
