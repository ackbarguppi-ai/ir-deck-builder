"use client";

import { useRouter } from "next/navigation";
import { TEMPLATES } from "@/lib/templates";
import { Users } from "lucide-react";

const GRADIENT_COLORS = [
  ["#1e3a5f", "#2563eb"],
  ["#0f766e", "#14b8a6"],
  ["#7c3aed", "#a78bfa"],
  ["#be123c", "#f43f5e"],
  ["#1e3a5f", "#0ea5e9"],
  ["#92400e", "#f59e0b"],
  ["#6b7280", "#9ca3af"],
];

export default function TemplatesPage() {
  const router = useRouter();

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Presentation Templates</h1>
      <p className="text-gray-500 mb-10">Choose a template to get started with your investor presentation.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {TEMPLATES.map((template, i) => {
          const [c1, c2] = GRADIENT_COLORS[i % GRADIENT_COLORS.length];
          return (
            <div
              key={template.id}
              className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div
                className="h-32 flex items-end p-4"
                style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}
              >
                <h3 className="text-white font-bold text-lg">{template.name}</h3>
              </div>
              <div className="p-5">
                <p className="text-sm text-gray-500 mb-4 leading-relaxed">{template.description}</p>
                <div className="flex items-center gap-3 mb-4">
                  <span className="flex items-center gap-1 text-xs text-gray-400">
                    <Users size={12} />
                    {template.audience}
                  </span>
                  <span className="text-xs text-gray-400">{template.slideCount} slides</span>
                </div>
                <button
                  onClick={() => router.push(`/builder?template=${template.id}`)}
                  className="w-full bg-[#1e3a5f] text-white text-sm py-2.5 rounded-lg font-medium hover:bg-[#2a4f7f] transition-colors"
                >
                  Use Template
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
