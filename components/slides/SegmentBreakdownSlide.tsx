"use client";

import { Slide } from "@/lib/types";
import dynamic from "next/dynamic";

const PieChart = dynamic(() => import("recharts").then((m) => m.PieChart), { ssr: false });
const Pie = dynamic(() => import("recharts").then((m) => m.Pie), { ssr: false });
const Cell = dynamic(() => import("recharts").then((m) => m.Cell), { ssr: false });
const Tooltip = dynamic(() => import("recharts").then((m) => m.Tooltip), { ssr: false });
const ResponsiveContainer = dynamic(() => import("recharts").then((m) => m.ResponsiveContainer), { ssr: false });

export default function SegmentBreakdownSlide({ slide, primaryColor }: { slide: Slide; primaryColor: string }) {
  const segments = slide.segments || [];

  return (
    <div className="flex flex-col h-full p-8">
      <h2 className="text-2xl font-bold mb-1" style={{ color: primaryColor }}>
        {slide.title || "Segment Breakdown"}
      </h2>
      {slide.subtitle && <p className="text-sm text-gray-500 mb-4">{slide.subtitle}</p>}
      <div className="flex flex-1 items-center gap-8 min-h-0">
        <div className="w-1/2 h-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={segments} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius="80%" label={({ name, value }: { name?: string; value?: number }) => `${name ?? ""} ${value ?? 0}%`}>
                {segments.map((seg, i) => (
                  <Cell key={i} fill={seg.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="w-1/2 space-y-3">
          {segments.map((seg, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-4 h-4 rounded" style={{ backgroundColor: seg.color }} />
              <span className="text-sm text-gray-700">{seg.name}</span>
              <span className="text-sm font-bold text-gray-900 ml-auto">{seg.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
