"use client";

import { useState } from "react";
import { DeckData } from "@/lib/types";
import SlidePreviewGrid from "./SlidePreviewGrid";

interface Props {
  data: DeckData;
  onBack: () => void;
}

export default function Step3Generate({ data, onBack }: Props) {
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [error, setError] = useState("");

  async function handleGenerate() {
    setGenerating(true);
    setError("");
    try {
      const { generatePptx } = await import("@/lib/generatePptx");
      await generatePptx(data);
      setGenerated(true);
    } catch (e) {
      console.error(e);
      setError("Failed to generate PPTX. Please try again.");
    } finally {
      setGenerating(false);
    }
  }

  function handlePrint() {
    window.print();
  }

  const { company, financial, inspiration } = data;
  const Q = financial.reportingQuarter;
  const year = company.fiscalYear;
  const currency = company.currency === "CAD" ? "C$" : "$";
  const totalRev = Object.values(financial.revenueCurrentYear).reduce((a, b) => a + b, 0);

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-6">
        <div className="flex items-start justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Your Presentation is Ready</h2>
            <p className="text-gray-500 mt-1">
              {company.companyName} ({company.ticker}) · Q{Q} {year} Earnings ·{" "}
              {company.exchange} · {company.currency}
            </p>
            {inspiration && inspiration.decks.length > 0 && (
              <p className="text-sm text-blue-600 mt-1">
                ✨ Style: <strong>{inspiration.stylePreference}</strong> ·{" "}
                Tone: <strong>{inspiration.tonePreference}</strong> ·{" "}
                {inspiration.decks.length} reference deck{inspiration.decks.length !== 1 ? "s" : ""} noted
              </p>
            )}
          </div>
          {/* Brand color swatch */}
          <div
            className="w-20 h-20 rounded-xl shrink-0 shadow-inner"
            style={{ background: `linear-gradient(135deg, ${company.primaryColor}, ${company.secondaryColor})` }}
          />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mt-6">
          <StatBox label="Total Revenue" value={`${currency}${totalRev}M`} />
          <StatBox label="Gross Margin" value={`${financial.grossMargin}%`} />
          <StatBox label="EBITDA Margin" value={`${financial.ebitdaMargin}%`} />
          <StatBox label="EPS" value={`${currency}${financial.eps.toFixed(2)}`} />
        </div>

        {/* Action buttons */}
        <div className="flex gap-4 mt-8 flex-wrap">
          <button
            onClick={handleGenerate}
            disabled={generating}
            className="flex items-center gap-2 px-8 py-4 bg-[#1e3a5f] text-white rounded-xl font-bold text-base hover:bg-[#163050] disabled:opacity-60 disabled:cursor-not-allowed transition-all shadow-md"
          >
            {generating ? (
              <>
                <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                </svg>
                Generating…
              </>
            ) : generated ? (
              "⬇️ Download PPTX Again"
            ) : (
              "⬇️ Generate & Download PPTX"
            )}
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-6 py-4 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold text-base hover:bg-gray-50 transition-all"
          >
            🖨️ Print / Download PDF
          </button>

          <button
            onClick={onBack}
            className="px-6 py-4 border border-gray-200 text-gray-500 rounded-xl font-medium hover:bg-gray-50 transition-all"
          >
            ← Edit Data
          </button>
        </div>

        {error && (
          <div className="mt-4 text-red-600 text-sm bg-red-50 px-4 py-3 rounded-lg border border-red-200">
            {error}
          </div>
        )}

        {generated && (
          <div className="mt-4 bg-green-50 border border-green-200 rounded-lg px-4 py-3 text-green-700 text-sm font-medium">
            ✅ PPTX downloaded! Check your Downloads folder for{" "}
            <code className="font-mono">{company.ticker}_Q{Q}_{year}_Earnings.pptx</code>
          </div>
        )}
      </div>

      {/* Slide preview */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <h3 className="text-lg font-bold text-gray-900 mb-2">Slide Preview</h3>
        <p className="text-sm text-gray-400 mb-6">
          11 slides · {company.exchange} · {company.currency} · Professional investor presentation
        </p>
        <SlidePreviewGrid data={data} />
      </div>
    </div>
  );
}

function StatBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
      <div className="text-xs text-gray-500 mb-1">{label}</div>
      <div className="text-xl font-bold text-[#1e3a5f]">{value}</div>
    </div>
  );
}
