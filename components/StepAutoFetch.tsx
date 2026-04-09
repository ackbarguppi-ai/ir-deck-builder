"use client";

import { useEffect, useState } from "react";
import { DeckData, FetchedFinancials, FetchStatus, FinancialData } from "@/lib/types";
import { fetchFinancials } from "@/lib/fetchFinancials";

interface Props {
  data: DeckData;
  onUpdate: (updates: Partial<DeckData>) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function StepAutoFetch({ data, onUpdate, onNext, onBack }: Props) {
  const [status, setStatus] = useState<FetchStatus>("idle");
  const [statusMsg, setStatusMsg] = useState("");
  const [fetched, setFetched] = useState<FetchedFinancials | null>(null);
  const [applied, setApplied] = useState(false);

  const ticker = data.company.ticker;
  const exchange = data.company.exchange;

  useEffect(() => {
    if (!ticker) return;
    setStatus("idle");
    setFetched(null);
    setApplied(false);
  }, [ticker, exchange]);

  async function handleFetch() {
    setStatus("loading");
    setStatusMsg(`Searching for ${ticker} on ${exchange}...`);

    const result = await fetchFinancials(ticker, exchange, (s, msg) => {
      setStatus(s);
      setStatusMsg(msg);
    });

    setFetched(result);

    if (result) {
      // Auto-apply what we got to fill in the financial data
      applyFetched(result);
    }
  }

  function applyFetched(f: FetchedFinancials) {
    const current = data.financial;

    const updated: Partial<FinancialData> = {};

    if (f.revenueCurrentYear) {
      updated.revenueCurrentYear = {
        q1: f.revenueCurrentYear.q1 ?? current.revenueCurrentYear.q1,
        q2: f.revenueCurrentYear.q2 ?? current.revenueCurrentYear.q2,
        q3: f.revenueCurrentYear.q3 ?? current.revenueCurrentYear.q3,
        q4: f.revenueCurrentYear.q4 ?? current.revenueCurrentYear.q4,
      };
    }
    if (f.revenuePriorYear) {
      updated.revenuePriorYear = {
        q1: f.revenuePriorYear.q1 ?? current.revenuePriorYear.q1,
        q2: f.revenuePriorYear.q2 ?? current.revenuePriorYear.q2,
        q3: f.revenuePriorYear.q3 ?? current.revenuePriorYear.q3,
        q4: f.revenuePriorYear.q4 ?? current.revenuePriorYear.q4,
      };
    }
    if (f.grossMarginPct != null) updated.grossMargin = f.grossMarginPct;
    if (f.ebitdaMarginPct != null) updated.ebitdaMargin = f.ebitdaMarginPct;
    if (f.netIncome != null) updated.netIncome = f.netIncome;
    if (f.eps != null) updated.eps = f.eps;
    if (f.segments && f.segments.length > 0) updated.segments = f.segments;
    if (f.reportingQuarter) updated.reportingQuarter = f.reportingQuarter;

    const companyUpdates: Partial<typeof data.company> = {};
    if (f.sector && !data.company.industry) {
      // Map sector to our industry
    }
    if (f.irPageUrl) companyUpdates.irPageUrl = f.irPageUrl;

    onUpdate({
      financial: { ...current, ...updated },
      ...(Object.keys(companyUpdates).length > 0 ? { company: { ...data.company, ...companyUpdates } } : {}),
    });

    setApplied(true);
  }

  const statusColors: Record<FetchStatus, string> = {
    idle: "text-gray-500",
    loading: "text-blue-600",
    success: "text-green-600",
    partial: "text-amber-600",
    error: "text-red-600",
  };

  const statusIcons: Record<FetchStatus, string> = {
    idle: "",
    loading: "⏳",
    success: "✅",
    partial: "⚠️",
    error: "❌",
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Auto-Fetch Financial Data</h2>
          <p className="text-gray-500 mt-1">
            We'll pull revenue, margins, EPS and more from public sources so you don't have to type it all in.
          </p>
        </div>

        {/* Ticker summary */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6 flex items-center gap-4">
          <div className="text-3xl font-bold text-[#1e3a5f]">{ticker}</div>
          <div>
            <div className="text-sm font-semibold text-gray-700">{data.company.companyName}</div>
            <div className="text-xs text-gray-500">{exchange} · {data.company.currency} · {data.company.industry}</div>
          </div>
          {data.company.irPageUrl && (
            <a
              href={data.company.irPageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto text-xs text-blue-600 hover:underline"
            >
              IR Page →
            </a>
          )}
        </div>

        {/* Source badges */}
        <div className="mb-6">
          <div className="text-sm font-medium text-gray-600 mb-2">Data Sources</div>
          <div className="flex gap-2 flex-wrap">
            {exchange === "TSX" || exchange === "TSXV" ? (
              <>
                <SourceBadge icon="🇨🇦" label="SEDAR+" />
                <SourceBadge icon="📈" label="TMX Money" />
                <SourceBadge icon="💹" label="Yahoo Finance" />
                <SourceBadge icon="🌐" label="Investor Relations Page" />
              </>
            ) : (
              <>
                <SourceBadge icon="🇺🇸" label="SEC EDGAR" />
                <SourceBadge icon="💹" label="Yahoo Finance" />
                <SourceBadge icon="🌐" label="Investor Relations Page" />
              </>
            )}
          </div>
        </div>

        {/* Fetch button */}
        <div className="text-center mb-6">
          <button
            onClick={handleFetch}
            disabled={status === "loading"}
            className="px-10 py-4 bg-[#0ea5e9] text-white rounded-xl font-semibold text-lg hover:bg-[#0284c7] disabled:opacity-60 disabled:cursor-not-allowed transition-all shadow-sm"
          >
            {status === "loading" ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                </svg>
                Fetching…
              </span>
            ) : (
              `🔍 Fetch Financial Data for ${ticker}`
            )}
          </button>
        </div>

        {/* Status message */}
        {statusMsg && (
          <div className={`text-center text-sm mb-4 ${statusColors[status]}`}>
            {statusIcons[status]} {statusMsg}
          </div>
        )}

        {/* Results */}
        {fetched && applied && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-5 mb-6">
            <div className="font-semibold text-green-800 mb-3">
              ✅ Data pre-filled from {fetched.source || "public sources"}
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              {fetched.revenueCurrentYear && (
                <DataRow label="Revenue (Q1–Q4)"
                  value={`${data.company.currency === "CAD" ? "C$" : "$"}${Object.values(fetched.revenueCurrentYear).filter(Boolean).join("M / $")}M`} />
              )}
              {fetched.grossMarginPct != null && (
                <DataRow label="Gross Margin" value={`${fetched.grossMarginPct}%`} />
              )}
              {fetched.ebitdaMarginPct != null && (
                <DataRow label="EBITDA Margin" value={`${fetched.ebitdaMarginPct}%`} />
              )}
              {fetched.eps != null && (
                <DataRow label="EPS" value={`${data.company.currency === "CAD" ? "C$" : "$"}${fetched.eps.toFixed(2)}`} />
              )}
              {fetched.netIncome != null && (
                <DataRow label="Net Income" value={`${data.company.currency === "CAD" ? "C$" : "$"}${fetched.netIncome}M`} />
              )}
              {fetched.sector && <DataRow label="Sector" value={fetched.sector} />}
            </div>
            <p className="text-xs text-green-600 mt-3">
              All values pre-filled into the financial form. You can review and edit them in the next step.
            </p>
          </div>
        )}

        {/* Skip option */}
        {status !== "loading" && !applied && (
          <div className="text-center">
            <button onClick={onNext} className="text-sm text-gray-400 hover:text-gray-600 underline">
              Skip — I'll enter data manually
            </button>
          </div>
        )}

        {/* Navigation */}
        <div className="mt-8 flex justify-between">
          <button
            onClick={onBack}
            className="px-6 py-2.5 border border-gray-300 rounded-xl text-gray-600 hover:bg-gray-50 transition-all"
          >
            ← Back
          </button>
          <button
            onClick={onNext}
            className="px-8 py-3 bg-[#1e3a5f] text-white rounded-xl font-semibold hover:bg-[#163050] transition-all"
          >
            Next: Inspiration →
          </button>
        </div>
      </div>
    </div>
  );
}

function SourceBadge({ icon, label }: { icon: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-100 text-gray-600 text-xs font-medium">
      {icon} {label}
    </span>
  );
}

function DataRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between bg-white rounded-lg px-3 py-2 border border-green-100">
      <span className="text-gray-500">{label}</span>
      <span className="font-semibold text-gray-800">{value}</span>
    </div>
  );
}
