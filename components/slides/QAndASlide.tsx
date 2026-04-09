"use client";

import { Slide } from "@/lib/types";

export default function QAndASlide({ slide, primaryColor }: { slide: Slide; primaryColor: string }) {
  return (
    <div
      className="flex flex-col items-center justify-center h-full"
      style={{ backgroundColor: `${primaryColor}08` }}
    >
      <h2 className="text-6xl font-bold mb-4" style={{ color: primaryColor }}>
        Q & A
      </h2>
      {slide.subtitle && <p className="text-lg text-gray-500">{slide.subtitle}</p>}
      {!slide.subtitle && slide.title !== "Q&A" && (
        <p className="text-lg text-gray-500">{slide.title}</p>
      )}
    </div>
  );
}
