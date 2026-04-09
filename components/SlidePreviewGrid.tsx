"use client";

import { DeckData } from "@/lib/types";
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, Legend, ResponsiveContainer,
} from "recharts";

interface Props {
  data: DeckData;
}

const COLORS = ["#1e3a5f", "#0ea5e9", "#34a853", "#fbbc04", "#ea4335"];

export default function SlidePreviewGrid({ data }: Props) {
  const { company, financial } = data;
  const Q = financial.reportingQuarter;
  const year = company.fiscalYear;
  const primary = company.primaryColor;
  const secondary = company.secondaryColor;
  const currency = company.currency === "CAD" ? "C$" : "$";

  const slides = [
    {
      num: 1, title: "Title Slide",
      preview: <TitleSlide company={company} Q={Q} year={year} primary={primary} secondary={secondary} />,
    },
    {
      num: 2, title: "Safe Harbor",
      preview: <SafeHarborSlide currency={company.currency} />,
    },
    {
      num: 3, title: "Q Highlights",
      preview: <HighlightsSlide financial={financial} primary={primary} secondary={secondary} currency={currency} Q={Q} year={year} />,
    },
    {
      num: 4, title: "Revenue Overview",
      preview: <RevenueSlide financial={financial} primary={primary} secondary={secondary} year={year} currency={currency} />,
    },
    {
      num: 5, title: "Segment Breakdown",
      preview: <SegmentsSlide financial={financial} primary={primary} secondary={secondary} />,
    },
    {
      num: 6, title: "Profitability",
      preview: <ProfitabilitySlide financial={financial} primary={primary} secondary={secondary} currency={currency} />,
    },
    {
      num: 7, title: "Key Metrics",
      preview: <KPIsSlide financial={financial} primary={primary} secondary={secondary} />,
    },
    {
      num: 8, title: "Strategic Priorities",
      preview: <StrategicSlide financial={financial} primary={primary} secondary={secondary} />,
    },
    {
      num: 9, title: "Guidance",
      preview: <GuidanceSlide financial={financial} primary={primary} secondary={secondary} currency={currency} />,
    },
    {
      num: 10, title: "Q&A",
      preview: <QASlide primary={primary} secondary={secondary} company={company} Q={Q} year={year} />,
    },
    {
      num: 11, title: "Appendix",
      preview: <AppendixSlide financial={financial} primary={primary} currency={currency} year={year} />,
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {slides.map(slide => (
        <div key={slide.num} className="group">
          <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition-shadow" style={{ aspectRatio: "16/9" }}>
            <div className="w-full h-full relative overflow-hidden">
              {slide.preview}
            </div>
          </div>
          <div className="mt-1.5 flex items-center gap-2">
            <span className="text-xs font-bold text-gray-400">{slide.num}</span>
            <span className="text-xs text-gray-600">{slide.title}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Slide components ──────────────────────────────────────────────────────────

function TitleSlide({ company, Q, year, primary, secondary }: {
  company: DeckData["company"]; Q: number; year: number; primary: string; secondary: string;
}) {
  return (
    <div className="w-full h-full flex flex-col justify-center items-start px-6 py-4" style={{ background: primary }}>
      <div className="text-white font-bold text-lg leading-tight">{company.companyName}</div>
      <div className="text-xs mt-1" style={{ color: secondary }}>Q{Q} {year} Earnings Presentation</div>
      <div className="text-xs mt-1 text-blue-200">{company.ticker} · {company.exchange}</div>
      <div className="absolute bottom-0 left-0 right-0 h-1" style={{ background: secondary }} />
    </div>
  );
}

function SafeHarborSlide({ currency }: { currency: string }) {
  return (
    <div className="w-full h-full bg-white p-3 flex flex-col">
      <div className="bg-[#1e3a5f] text-white text-xs font-bold px-2 py-1 mb-2 rounded">Forward-Looking Statements</div>
      <div className="text-[7px] text-gray-500 leading-relaxed line-clamp-6">
        This presentation contains forward-looking statements. These statements involve risks and uncertainties that could cause actual results to differ materially. All financial figures presented in {currency}. Please refer to the company's most recent filings for reconciliations and risk factors.
      </div>
    </div>
  );
}

function HighlightsSlide({ financial, primary, secondary, currency, Q, year }: {
  financial: DeckData["financial"]; primary: string; secondary: string; currency: string; Q: number; year: number;
}) {
  const totalRev = Object.values(financial.revenueCurrentYear).reduce((a, b) => a + b, 0);
  const metrics = [
    { label: "Revenue", value: `${currency}${totalRev}M` },
    { label: "Gross Margin", value: `${financial.grossMargin}%` },
    { label: "EBITDA", value: `${financial.ebitdaMargin}%` },
    { label: "EPS", value: `${currency}${financial.eps.toFixed(2)}` },
  ];
  return (
    <div className="w-full h-full bg-white p-2 flex flex-col">
      <div className="text-white text-xs font-bold px-2 py-1 mb-2 rounded" style={{ background: primary }}>Q{Q} {year} Highlights</div>
      <div className="grid grid-cols-2 gap-1.5 flex-1">
        {metrics.map((m, i) => (
          <div key={i} className="rounded-lg p-2 flex flex-col justify-between" style={{ background: "#f0f4f8", borderLeft: `3px solid ${secondary}` }}>
            <div className="text-[8px] text-gray-500">{m.label}</div>
            <div className="text-sm font-bold" style={{ color: primary }}>{m.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function RevenueSlide({ financial, primary, secondary, year, currency }: {
  financial: DeckData["financial"]; primary: string; secondary: string; year: number; currency: string;
}) {
  const cy = financial.revenueCurrentYear;
  const py = financial.revenuePriorYear;
  const chartData = [
    { q: "Q1", [year]: cy.q1, [year - 1]: py.q1 },
    { q: "Q2", [year]: cy.q2, [year - 1]: py.q2 },
    { q: "Q3", [year]: cy.q3, [year - 1]: py.q3 },
    { q: "Q4", [year]: cy.q4, [year - 1]: py.q4 },
  ];
  return (
    <div className="w-full h-full bg-white p-2 flex flex-col">
      <div className="text-white text-xs font-bold px-2 py-1 mb-1 rounded" style={{ background: primary }}>Revenue Overview</div>
      <div className="flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
            <XAxis dataKey="q" tick={{ fontSize: 8 }} />
            <YAxis tick={{ fontSize: 7 }} />
            <Tooltip formatter={(v) => `${currency}${v}M`} contentStyle={{ fontSize: 9 }} />
            <Bar dataKey={String(year)} fill={primary} radius={[2, 2, 0, 0]} />
            <Bar dataKey={String(year - 1)} fill={secondary} radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function SegmentsSlide({ financial, primary, secondary }: {
  financial: DeckData["financial"]; primary: string; secondary: string;
}) {
  const segs = financial.segments;
  const colors = [primary, secondary, "#34a853", "#fbbc04", "#ea4335"];
  if (segs.length === 0) {
    return <div className="w-full h-full bg-white flex items-center justify-center text-xs text-gray-400 p-4">No segments defined</div>;
  }
  return (
    <div className="w-full h-full bg-white p-2 flex flex-col">
      <div className="text-white text-xs font-bold px-2 py-1 mb-1 rounded" style={{ background: primary }}>Segment Breakdown</div>
      <div className="flex-1 flex items-center">
        <div className="w-1/2">
          <ResponsiveContainer width="100%" height={80}>
            <PieChart>
              <Pie data={segs} dataKey="revenue" nameKey="name" cx="50%" cy="50%" outerRadius={35} innerRadius={15}>
                {segs.map((_, i) => <Cell key={i} fill={colors[i] || "#ccc"} />)}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="w-1/2 space-y-1">
          {segs.map((seg, i) => (
            <div key={i} className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-sm shrink-0" style={{ background: colors[i] || "#ccc" }} />
              <span className="text-[8px] text-gray-600 truncate">{seg.name}</span>
              <span className="text-[8px] font-bold ml-auto" style={{ color: primary }}>{seg.revenue}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProfitabilitySlide({ financial, primary, secondary, currency }: {
  financial: DeckData["financial"]; primary: string; secondary: string; currency: string;
}) {
  const chartData = [
    { q: "Q1", GM: financial.grossMargin - 2, EBITDA: financial.ebitdaMargin - 2 },
    { q: "Q2", GM: financial.grossMargin - 1, EBITDA: financial.ebitdaMargin - 1 },
    { q: "Q3", GM: financial.grossMargin, EBITDA: financial.ebitdaMargin },
    { q: "Q4", GM: financial.grossMargin + 1, EBITDA: financial.ebitdaMargin + 1 },
  ];
  return (
    <div className="w-full h-full bg-white p-2 flex flex-col">
      <div className="text-white text-xs font-bold px-2 py-1 mb-1 rounded" style={{ background: primary }}>Profitability</div>
      <div className="flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
            <XAxis dataKey="q" tick={{ fontSize: 8 }} />
            <YAxis tick={{ fontSize: 7 }} unit="%" />
            <Tooltip formatter={(v) => `${v}%`} contentStyle={{ fontSize: 9 }} />
            <Line type="monotone" dataKey="GM" stroke={primary} strokeWidth={2} dot={false} name="Gross Margin" />
            <Line type="monotone" dataKey="EBITDA" stroke={secondary} strokeWidth={2} dot={false} name="EBITDA" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function KPIsSlide({ financial, primary, secondary }: {
  financial: DeckData["financial"]; primary: string; secondary: string;
}) {
  return (
    <div className="w-full h-full bg-white p-2 flex flex-col">
      <div className="text-white text-xs font-bold px-2 py-1 mb-2 rounded" style={{ background: primary }}>Key Operating Metrics</div>
      <div className="grid grid-cols-3 gap-1.5 flex-1">
        {financial.kpis.slice(0, 6).map((kpi, i) => (
          <div key={i} className="rounded p-1.5 bg-gray-50 border-t-2" style={{ borderColor: secondary }}>
            <div className="text-[6px] text-gray-400 leading-tight line-clamp-2">{kpi.name}</div>
            <div className="text-xs font-bold leading-tight mt-0.5" style={{ color: primary }}>
              {kpi.value}{kpi.unit}
            </div>
            {kpi.change && (
              <div className={`text-[7px] font-bold ${kpi.change.startsWith("+") ? "text-green-600" : "text-red-500"}`}>
                {kpi.change}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function StrategicSlide({ financial, primary, secondary }: {
  financial: DeckData["financial"]; primary: string; secondary: string;
}) {
  return (
    <div className="w-full h-full bg-white p-2 flex flex-col">
      <div className="text-white text-xs font-bold px-2 py-1 mb-2 rounded" style={{ background: primary }}>Strategic Priorities</div>
      <div className="space-y-1.5">
        {financial.strategicHighlights.slice(0, 4).map((hl, i) => (
          <div key={i} className="flex items-start gap-1.5">
            <div className="w-4 h-4 rounded text-white text-[7px] flex items-center justify-center font-bold shrink-0" style={{ background: secondary }}>
              {i + 1}
            </div>
            <div className="text-[7px] text-gray-600 leading-snug line-clamp-2">{hl}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function GuidanceSlide({ financial, primary, secondary, currency }: {
  financial: DeckData["financial"]; primary: string; secondary: string; currency: string;
}) {
  return (
    <div className="w-full h-full bg-white p-2 flex flex-col items-center justify-center">
      <div className="text-white text-xs font-bold px-2 py-1 mb-4 rounded self-stretch" style={{ background: primary }}>
        Guidance & Outlook
      </div>
      <div className="rounded-xl p-4 text-center" style={{ background: "#eff6ff", border: `2px solid ${secondary}` }}>
        <div className="text-[9px] text-gray-500 mb-1">Revenue Guidance</div>
        <div className="text-base font-bold" style={{ color: primary }}>
          {currency}{financial.guidanceRevenueLow}M – {currency}{financial.guidanceRevenueHigh}M
        </div>
        <div className="text-[9px] mt-1" style={{ color: secondary }}>{financial.guidancePeriod}</div>
      </div>
    </div>
  );
}

function QASlide({ primary, secondary, company, Q, year }: {
  primary: string; secondary: string; company: DeckData["company"]; Q: number; year: number;
}) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center" style={{ background: primary }}>
      <div className="text-white font-black" style={{ fontSize: 36 }}>Q&A</div>
      <div className="text-xs mt-2" style={{ color: secondary }}>Questions & Discussion</div>
      <div className="text-[9px] text-blue-200 mt-1">{company.ticker} · Q{Q} {year}</div>
      <div className="absolute bottom-0 left-0 right-0 h-1" style={{ background: secondary }} />
    </div>
  );
}

function AppendixSlide({ financial, primary, currency, year }: {
  financial: DeckData["financial"]; primary: string; currency: string; year: number;
}) {
  const cy = financial.revenueCurrentYear;
  const py = financial.revenuePriorYear;
  const rows = [
    ["", "Q1", "Q2", "Q3", "Q4"],
    [`${year}`, `${currency}${cy.q1}`, `${currency}${cy.q2}`, `${currency}${cy.q3}`, `${currency}${cy.q4}`],
    [`${year - 1}`, `${currency}${py.q1}`, `${currency}${py.q2}`, `${currency}${py.q3}`, `${currency}${py.q4}`],
  ];
  return (
    <div className="w-full h-full bg-white p-2 flex flex-col">
      <div className="text-white text-xs font-bold px-2 py-1 mb-2 rounded" style={{ background: primary }}>Appendix</div>
      <table className="w-full text-[7px] border-collapse">
        {rows.map((row, i) => (
          <tr key={i} className={i === 0 ? "bg-gray-100" : i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
            {row.map((cell, j) => (
              <td key={j} className="px-1 py-0.5 border border-gray-200 font-medium text-gray-600">{cell}</td>
            ))}
          </tr>
        ))}
      </table>
      <div className="text-[6px] text-gray-400 mt-2">All figures in {currency}M · Revenue by quarter</div>
    </div>
  );
}
