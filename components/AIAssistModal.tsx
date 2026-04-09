"use client";

import { SlideType } from "@/lib/types";
import { getTalkingPoints } from "@/lib/aiAssist";
import { X, Copy, Sparkles } from "lucide-react";

interface Props {
  slideType: SlideType;
  onClose: () => void;
}

export default function AIAssistModal({ slideType, onClose }: Props) {
  const points = getTalkingPoints(slideType);

  const copyAll = () => {
    navigator.clipboard.writeText(points.join("\n"));
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={onClose}>
      <div
        className="bg-white rounded-xl shadow-2xl w-full max-w-lg mx-4 p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Sparkles size={20} className="text-amber-500" />
            <h3 className="text-lg font-bold text-gray-900">AI Talking Points</h3>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={20} />
          </button>
        </div>
        <p className="text-sm text-gray-500 mb-4">
          Suggested talking points for this slide type:
        </p>
        <ul className="space-y-3 mb-6">
          {points.map((point, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                {i + 1}
              </span>
              <span className="text-sm text-gray-700">{point}</span>
            </li>
          ))}
        </ul>
        <button
          onClick={copyAll}
          className="w-full flex items-center justify-center gap-2 bg-gray-900 text-white rounded-lg py-2.5 text-sm font-medium hover:bg-gray-800 transition-colors"
        >
          <Copy size={14} />
          Copy All
        </button>
      </div>
    </div>
  );
}
