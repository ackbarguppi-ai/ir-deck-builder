"use client";

import { useEffect, useCallback, useState } from "react";
import { Slide } from "@/lib/types";
import SlideRenderer from "./SlideRenderer";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

interface Props {
  slides: Slide[];
  primaryColor: string;
  initialIndex?: number;
  onClose: () => void;
}

export default function PresentationMode({ slides, primaryColor, initialIndex = 0, onClose }: Props) {
  const [current, setCurrent] = useState(initialIndex);

  const prev = useCallback(() => setCurrent((c) => Math.max(0, c - 1)), []);
  const next = useCallback(() => setCurrent((c) => Math.min(slides.length - 1, c + 1)), [slides.length]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [prev, next, onClose]);

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center">
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white/60 hover:text-white z-10"
      >
        <X size={28} />
      </button>

      <div className="w-full max-w-5xl aspect-video bg-white rounded-lg shadow-2xl overflow-hidden">
        {slides[current] && (
          <SlideRenderer slide={slides[current]} primaryColor={primaryColor} />
        )}
      </div>

      <div className="flex items-center gap-6 mt-6">
        <button
          onClick={prev}
          disabled={current === 0}
          className="text-white/60 hover:text-white disabled:text-white/20"
        >
          <ChevronLeft size={32} />
        </button>
        <span className="text-white text-sm font-medium">
          {current + 1} / {slides.length}
        </span>
        <button
          onClick={next}
          disabled={current === slides.length - 1}
          className="text-white/60 hover:text-white disabled:text-white/20"
        >
          <ChevronRight size={32} />
        </button>
      </div>
    </div>
  );
}
