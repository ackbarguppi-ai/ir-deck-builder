"use client";

import Link from "next/link";
import { BarChart3, Sparkles, PieChart, Shield, FileDown } from "lucide-react";

const features = [
  {
    icon: BarChart3,
    title: "Professional Templates",
    description: "Start with pre-built templates for earnings calls, investor days, IPO roadshows, and more.",
  },
  {
    icon: Sparkles,
    title: "AI Content Assist",
    description: "Get smart talking point suggestions tailored to each slide type and your company data.",
  },
  {
    icon: PieChart,
    title: "Financial Charts",
    description: "Interactive revenue charts, segment breakdowns, and KPI dashboards built right in.",
  },
  {
    icon: Shield,
    title: "SEC Compliance",
    description: "Built-in safe harbor statements, non-GAAP disclaimers, and forward-looking statement notices.",
  },
  {
    icon: FileDown,
    title: "Export PDF & PPTX",
    description: "Download your deck as a PowerPoint file or print to PDF. Ready for your next call.",
  },
];

export default function Home() {
  return (
    <div className="min-h-[calc(100vh-3.5rem)]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 py-24 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight mb-6">
          Build Investor Presentations<br />in Minutes, Not Weeks
        </h1>
        <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-10">
          The modern deck builder for IR teams. Professional templates, financial charts,
          AI-assisted content, and SEC-compliant formatting — all in one tool.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link
            href="/builder"
            className="bg-[#1e3a5f] text-white px-8 py-3 rounded-lg text-base font-semibold hover:bg-[#2a4f7f] transition-colors"
          >
            Start Building
          </Link>
          <Link
            href="/templates"
            className="text-[#1e3a5f] px-6 py-3 rounded-lg text-base font-semibold hover:bg-gray-100 transition-colors"
          >
            Browse Templates
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={i} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center mb-4">
                  <Icon size={20} className="text-[#1e3a5f]" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.description}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
