"use client";

import { Slide } from "@/lib/types";

export default function TitleSlide({ slide, primaryColor }: { slide: Slide; primaryColor: string }) {
  return (
    <div className="flex flex-col justify-between h-full p-8">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center text-white text-xl font-bold mb-6"
            style={{ backgroundColor: primaryColor }}
          >
            IR
          </div>
          <h1 className="text-4xl font-bold mb-3" style={{ color: primaryColor }}>
            {slide.title || "Company Name"}
          </h1>
          {slide.subtitle && <p className="text-xl text-gray-500">{slide.subtitle}</p>}
        </div>
      </div>
      <div className="h-16 rounded-lg flex items-center px-6" style={{ backgroundColor: primaryColor }}>
        <p className="text-white text-sm">{new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</p>
      </div>
    </div>
  );
}
