"use client";

import { useState } from "react";
import { CompanyInfo, Currency, Exchange, Industry, PresentationType } from "@/lib/types";
import { detectExchange } from "@/lib/fetchFinancials";

const INDUSTRIES: Industry[] = [
  "Technology","Healthcare","Financial Services","Consumer","Energy",
  "Industrials","Real Estate","Materials","Utilities","Telecommunications","Other",
];
const PRESENTATION_TYPES: { value: PresentationType; label: string }[] = [
  { value: "quarterly-earnings", label: "Quarterly Earnings" },
  { value: "annual-meeting", label: "Annual Meeting" },
  { value: "investor-day", label: "Investor Day" },
  { value: "ipo-roadshow", label: "IPO Roadshow" },
  { value: "esg-report", label: "ESG Report" },
];
const EXCHANGES: Exchange[] = ["NYSE", "NASDAQ", "TSX", "TSXV", "Other"];

interface Props {
  data: { company: CompanyInfo };
  onUpdate: (c: CompanyInfo) => void;
  onNext: () => void;
}

export default function Step1CompanyInfo({ data, onUpdate, onNext }: Props) {
  const [co, setCo] = useState<CompanyInfo>(data.company);

  function update(patch: Partial<CompanyInfo>) {
    const next = { ...co, ...patch };
    setCo(next);
    onUpdate(next);
  }

  function handleTickerBlur() {
    if (!co.ticker) return;
    const detected = detectExchange(co.ticker);
    if (detected.cleanTicker !== co.ticker || detected.exchange !== co.exchange) {
      update({
        ticker: detected.cleanTicker,
        exchange: detected.exchange,
        currency: detected.currency,
      });
    }
  }

  function handleLogoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => update({ logo: reader.result as string });
    reader.readAsDataURL(file);
  }

  const isValid = co.companyName.trim() && co.ticker.trim();

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Company Information</h2>
          <p className="text-gray-500 mt-1">Enter your company details. We'll auto-fetch financial data in the next step.</p>
        </div>

        <div className="space-y-6">
          {/* Company name + ticker */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Company Name *</label>
              <input
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                value={co.companyName}
                onChange={(e) => update({ companyName: e.target.value })}
                placeholder="e.g. Shopify Inc."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Ticker Symbol *</label>
              <input
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 uppercase"
                value={co.ticker}
                onChange={(e) => update({ ticker: e.target.value.toUpperCase() })}
                onBlur={handleTickerBlur}
                placeholder="e.g. SHOP or SHOP.TO"
              />
              <p className="text-xs text-gray-400 mt-1">Append .TO for TSX, .V for TSXV</p>
            </div>
          </div>

          {/* Exchange + currency */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Exchange</label>
              <select
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                value={co.exchange}
                onChange={(e) => {
                  const ex = e.target.value as Exchange;
                  const currency: Currency = ex === "TSX" || ex === "TSXV" ? "CAD" : "USD";
                  update({ exchange: ex, currency });
                }}
              >
                {EXCHANGES.map((ex) => <option key={ex} value={ex}>{ex}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Currency</label>
              <div className="flex gap-3 mt-1">
                {(["USD", "CAD"] as Currency[]).map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => update({ currency: c })}
                    className={`flex-1 py-2.5 rounded-lg border text-sm font-medium transition-all ${
                      co.currency === c
                        ? "bg-[#1e3a5f] text-white border-[#1e3a5f]"
                        : "border-gray-300 text-gray-600 hover:border-blue-400"
                    }`}
                  >
                    {c === "USD" ? "🇺🇸 USD" : "🇨🇦 CAD"}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Industry + presentation type */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Industry / Sector</label>
              <select
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                value={co.industry}
                onChange={(e) => update({ industry: e.target.value as Industry })}
              >
                {INDUSTRIES.map((i) => <option key={i} value={i}>{i}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Presentation Type</label>
              <select
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                value={co.presentationType}
                onChange={(e) => update({ presentationType: e.target.value as PresentationType })}
              >
                {PRESENTATION_TYPES.map((pt) => (
                  <option key={pt.value} value={pt.value}>{pt.label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Fiscal year */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Fiscal Year</label>
              <input
                type="number"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                value={co.fiscalYear}
                onChange={(e) => update({ fiscalYear: parseInt(e.target.value) || 2026 })}
                min={2020} max={2030}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Logo (optional)</label>
              <input
                type="file"
                accept="image/*"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm text-gray-600 file:mr-3 file:py-1.5 file:px-3 file:rounded file:border-0 file:bg-blue-50 file:text-blue-700 file:font-medium"
                onChange={handleLogoUpload}
              />
            </div>
          </div>

          {/* Brand colors */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Brand Colors</label>
            <div className="flex gap-6 items-center">
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={co.primaryColor}
                  onChange={(e) => update({ primaryColor: e.target.value })}
                  className="w-10 h-10 rounded-lg border border-gray-300 cursor-pointer"
                />
                <div>
                  <div className="text-xs font-medium text-gray-600">Primary</div>
                  <div className="text-xs text-gray-400">{co.primaryColor}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={co.secondaryColor}
                  onChange={(e) => update({ secondaryColor: e.target.value })}
                  className="w-10 h-10 rounded-lg border border-gray-300 cursor-pointer"
                />
                <div>
                  <div className="text-xs font-medium text-gray-600">Secondary / Accent</div>
                  <div className="text-xs text-gray-400">{co.secondaryColor}</div>
                </div>
              </div>
              {/* Color preview */}
              <div
                className="flex-1 h-10 rounded-lg"
                style={{ background: `linear-gradient(to right, ${co.primaryColor}, ${co.secondaryColor})` }}
              />
            </div>
          </div>
        </div>

        <div className="mt-10 flex justify-end">
          <button
            onClick={onNext}
            disabled={!isValid}
            className="px-8 py-3 bg-[#1e3a5f] text-white rounded-xl font-semibold text-base hover:bg-[#163050] disabled:opacity-40 disabled:cursor-not-allowed transition-all"
          >
            Next: Auto-Fetch Data →
          </button>
        </div>
      </div>
    </div>
  );
}
