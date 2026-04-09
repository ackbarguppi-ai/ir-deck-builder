"use client";

import { useState } from "react";
import { DeckData, FinancialData, KPI, Segment } from "@/lib/types";

interface Props {
  data: DeckData;
  onUpdate: (f: FinancialData) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function Step2FinancialData({ data, onUpdate, onNext, onBack }: Props) {
  const [fin, setFin] = useState<FinancialData>(data.financial);
  const currency = data.company.currency === "CAD" ? "C$" : "$";

  function update(patch: Partial<FinancialData>) {
    const next = { ...fin, ...patch };
    setFin(next);
    onUpdate(next);
  }

  function updateRevQ(year: "current" | "prior", q: "q1" | "q2" | "q3" | "q4", val: string) {
    const key = year === "current" ? "revenueCurrentYear" : "revenuePriorYear";
    update({ [key]: { ...fin[key], [q]: parseFloat(val) || 0 } });
  }

  function updateKPI(i: number, field: keyof KPI, val: string) {
    const kpis = [...fin.kpis];
    kpis[i] = { ...kpis[i], [field]: val };
    update({ kpis });
  }

  function addKPI() {
    if (fin.kpis.length >= 6) return;
    update({ kpis: [...fin.kpis, { name: "", value: "", unit: "", change: "" }] });
  }

  function removeKPI(i: number) {
    update({ kpis: fin.kpis.filter((_, idx) => idx !== i) });
  }

  function updateSegment(i: number, field: keyof Segment, val: string) {
    const segs = [...fin.segments];
    segs[i] = { ...segs[i], [field]: field === "revenue" ? parseFloat(val) || 0 : val };
    update({ segments: segs });
  }

  function addSegment() {
    if (fin.segments.length >= 5) return;
    update({ segments: [...fin.segments, { name: "", revenue: 0 }] });
  }

  function removeSegment(i: number) {
    update({ segments: fin.segments.filter((_, idx) => idx !== i) });
  }

  function updateHighlight(i: number, val: string) {
    const hl = [...fin.strategicHighlights];
    hl[i] = val;
    update({ strategicHighlights: hl });
  }

  function addHighlight() {
    if (fin.strategicHighlights.length >= 5) return;
    update({ strategicHighlights: [...fin.strategicHighlights, ""] });
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Financial Data</h2>
          <p className="text-gray-500 mt-1">Review auto-filled data, make any adjustments, and fill in any gaps. All values in {data.company.currency} millions unless noted.</p>
        </div>

        {/* Reporting Quarter */}
        <Section title="Reporting Quarter">
          <div className="flex gap-3">
            {([1, 2, 3, 4] as const).map(q => (
              <button
                key={q}
                onClick={() => update({ reportingQuarter: q })}
                className={`w-16 py-2.5 rounded-xl border font-semibold text-sm transition-all ${
                  fin.reportingQuarter === q
                    ? "bg-[#1e3a5f] text-white border-[#1e3a5f]"
                    : "border-gray-300 text-gray-600 hover:border-blue-400"
                }`}
              >
                Q{q}
              </button>
            ))}
          </div>
        </Section>

        {/* Revenue */}
        <Section title={`Revenue (${currency}M)`}>
          <div className="grid grid-cols-1 gap-4">
            <RevenueRow
              label={`${data.company.fiscalYear} (Current Year)`}
              values={fin.revenueCurrentYear}
              onChange={(q, v) => updateRevQ("current", q, v)}
              currency={currency}
            />
            <RevenueRow
              label={`${data.company.fiscalYear - 1} (Prior Year)`}
              values={fin.revenuePriorYear}
              onChange={(q, v) => updateRevQ("prior", q, v)}
              currency={currency}
            />
          </div>
        </Section>

        {/* Profitability */}
        <Section title="Profitability">
          <div className="grid grid-cols-2 gap-4">
            <NumField label="Gross Margin %" value={fin.grossMargin} onChange={v => update({ grossMargin: v })} suffix="%" />
            <NumField label="EBITDA Margin %" value={fin.ebitdaMargin} onChange={v => update({ ebitdaMargin: v })} suffix="%" />
            <NumField label={`Net Income (${currency}M)`} value={fin.netIncome} onChange={v => update({ netIncome: v })} prefix={currency} />
            <NumField label="EPS (diluted)" value={fin.eps} onChange={v => update({ eps: v })} prefix={currency} step={0.01} />
          </div>
        </Section>

        {/* KPIs */}
        <Section title="Key Operating Metrics" action={{ label: "+ Add KPI", onClick: addKPI, disabled: fin.kpis.length >= 6 }}>
          <div className="space-y-3">
            {fin.kpis.map((kpi, i) => (
              <div key={i} className="grid grid-cols-4 gap-2 items-center">
                <input
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm col-span-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="Metric name"
                  value={kpi.name}
                  onChange={e => updateKPI(i, "name", e.target.value)}
                />
                <input
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="Value"
                  value={kpi.value}
                  onChange={e => updateKPI(i, "value", e.target.value)}
                />
                <input
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="Unit (e.g. M, %)"
                  value={kpi.unit}
                  onChange={e => updateKPI(i, "unit", e.target.value)}
                />
                <div className="flex gap-2">
                  <input
                    className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                    placeholder="Change (+12%)"
                    value={kpi.change}
                    onChange={e => updateKPI(i, "change", e.target.value)}
                  />
                  <button onClick={() => removeKPI(i)} className="text-gray-400 hover:text-red-400 px-2 text-lg">×</button>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Guidance */}
        <Section title="Guidance / Outlook">
          <div className="grid grid-cols-3 gap-4">
            <NumField
              label={`Revenue Low (${currency}M)`}
              value={fin.guidanceRevenueLow}
              onChange={v => update({ guidanceRevenueLow: v })}
              prefix={currency}
            />
            <NumField
              label={`Revenue High (${currency}M)`}
              value={fin.guidanceRevenueHigh}
              onChange={v => update({ guidanceRevenueHigh: v })}
              prefix={currency}
            />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Guidance Period</label>
              <input
                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="e.g. Q1 2027"
                value={fin.guidancePeriod}
                onChange={e => update({ guidancePeriod: e.target.value })}
              />
            </div>
          </div>
        </Section>

        {/* Strategic highlights */}
        <Section
          title="Strategic Highlights"
          action={{ label: "+ Add", onClick: addHighlight, disabled: fin.strategicHighlights.length >= 5 }}
        >
          <div className="space-y-2">
            {fin.strategicHighlights.map((hl, i) => (
              <div key={i} className="flex gap-2 items-center">
                <span className="text-sm font-bold text-gray-400 w-5">{i + 1}.</span>
                <input
                  className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="Key highlight or accomplishment..."
                  value={hl}
                  onChange={e => updateHighlight(i, e.target.value)}
                />
                <button
                  onClick={() => update({ strategicHighlights: fin.strategicHighlights.filter((_, idx) => idx !== i) })}
                  className="text-gray-400 hover:text-red-400 text-lg px-1"
                >×</button>
              </div>
            ))}
          </div>
        </Section>

        {/* Segments */}
        <Section
          title="Business Segments"
          action={{ label: "+ Add Segment", onClick: addSegment, disabled: fin.segments.length >= 5 }}
        >
          <div className="space-y-2">
            {fin.segments.map((seg, i) => (
              <div key={i} className="flex gap-3 items-center">
                <input
                  className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="Segment name"
                  value={seg.name}
                  onChange={e => updateSegment(i, "name", e.target.value)}
                />
                <div className="flex items-center gap-1">
                  <input
                    type="number"
                    className="w-24 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                    placeholder="% share"
                    value={seg.revenue}
                    onChange={e => updateSegment(i, "revenue", e.target.value)}
                    min={0} max={100}
                  />
                  <span className="text-gray-400 text-sm">%</span>
                </div>
                <button onClick={() => removeSegment(i)} className="text-gray-400 hover:text-red-400 text-lg px-1">×</button>
              </div>
            ))}
          </div>
          {fin.segments.length > 0 && (
            <div className="text-xs text-gray-400 mt-1">
              Total: {fin.segments.reduce((s, seg) => s + seg.revenue, 0)}% (should add up to 100%)
            </div>
          )}
        </Section>

        <div className="mt-8 flex justify-between">
          <button onClick={onBack} className="px-6 py-2.5 border border-gray-300 rounded-xl text-gray-600 hover:bg-gray-50 transition-all">
            ← Back
          </button>
          <button
            onClick={onNext}
            className="px-8 py-3 bg-[#1e3a5f] text-white rounded-xl font-semibold hover:bg-[#163050] transition-all"
          >
            Next: Generate Deck →
          </button>
        </div>
      </div>
    </div>
  );
}

function Section({
  title,
  children,
  action,
}: {
  title: string;
  children: React.ReactNode;
  action?: { label: string; onClick: () => void; disabled?: boolean };
}) {
  return (
    <div className="mb-8 border-b border-gray-100 pb-8 last:border-0">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-base font-semibold text-gray-800">{title}</h3>
        {action && (
          <button
            onClick={action.onClick}
            disabled={action.disabled}
            className="text-sm text-blue-600 hover:text-blue-800 font-medium disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {action.label}
          </button>
        )}
      </div>
      {children}
    </div>
  );
}

function RevenueRow({
  label,
  values,
  onChange,
  currency,
}: {
  label: string;
  values: { q1: number; q2: number; q3: number; q4: number };
  onChange: (q: "q1" | "q2" | "q3" | "q4", v: string) => void;
  currency: string;
}) {
  return (
    <div>
      <div className="text-xs font-medium text-gray-500 mb-2">{label}</div>
      <div className="grid grid-cols-4 gap-2">
        {(["q1", "q2", "q3", "q4"] as const).map(q => (
          <div key={q}>
            <label className="block text-xs text-gray-400 mb-1 uppercase">{q}</label>
            <div className="relative">
              <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 text-xs">{currency}</span>
              <input
                type="number"
                className="w-full border border-gray-300 rounded-lg pl-6 pr-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={values[q]}
                onChange={e => onChange(q, e.target.value)}
                min={0}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function NumField({
  label,
  value,
  onChange,
  prefix,
  suffix,
  step = 0.1,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  prefix?: string;
  suffix?: string;
  step?: number;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <div className="relative">
        {prefix && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">{prefix}</span>}
        <input
          type="number"
          className={`w-full border border-gray-300 rounded-lg py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 ${prefix ? "pl-8 pr-3" : "px-3"} ${suffix ? "pr-8" : ""}`}
          value={value}
          step={step}
          onChange={e => onChange(parseFloat(e.target.value) || 0)}
        />
        {suffix && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">{suffix}</span>}
      </div>
    </div>
  );
}
