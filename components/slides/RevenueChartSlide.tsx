"use client";

import { Slide } from "@/lib/types";
import dynamic from "next/dynamic";

const BarChart = dynamic(() => import("recharts").then((m) => m.BarChart), { ssr: false });
const Bar = dynamic(() => import("recharts").then((m) => m.Bar), { ssr: false });
const XAxis = dynamic(() => import("recharts").then((m) => m.XAxis), { ssr: false });
const YAxis = dynamic(() => import("recharts").then((m) => m.YAxis), { ssr: false });
const Tooltip = dynamic(() => import("recharts").then((m) => m.Tooltip), { ssr: false });
const ResponsiveContainer = dynamic(() => import("recharts").then((m) => m.ResponsiveContainer), { ssr: false });

export default function RevenueChartSlide({ slide, primaryColor }: { slide: Slide; primaryColor: string }) {
  const data = slide.chartData || [];

  return (
    <div className="flex flex-col h-full p-8">
      <h2 className="text-2xl font-bold mb-1" style={{ color: primaryColor }}>
        {slide.title || "Revenue Chart"}
      </h2>
      {slide.subtitle && <p className="text-sm text-gray-500 mb-4">{slide.subtitle}</p>}
      {slide.isNonGAAP && (
        <span className="inline-block mb-3 px-2 py-1 bg-orange-100 text-orange-800 text-xs font-semibold rounded w-fit">Non-GAAP</span>
      )}
      <div className="flex-1 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
            <XAxis dataKey="period" tick={{ fontSize: 10 }} />
            <YAxis tick={{ fontSize: 10 }} />
            <Tooltip />
            <Bar dataKey="revenue" fill={primaryColor} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
