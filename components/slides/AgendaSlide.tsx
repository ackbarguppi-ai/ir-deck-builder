"use client";

import { Slide } from "@/lib/types";

export default function AgendaSlide({ slide, primaryColor }: { slide: Slide; primaryColor: string }) {
  return (
    <div className="flex flex-col h-full p-8">
      <h2 className="text-2xl font-bold mb-6" style={{ color: primaryColor }}>
        {slide.title || "Agenda"}
      </h2>
      <ol className="space-y-4 flex-1">
        {(slide.bullets || []).map((item, i) => (
          <li key={i} className="flex items-start gap-4">
            <span
              className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0"
              style={{ backgroundColor: primaryColor }}
            >
              {i + 1}
            </span>
            <span className="text-lg text-gray-700 pt-1">{item}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
