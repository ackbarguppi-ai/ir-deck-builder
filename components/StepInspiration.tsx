"use client";

import { useState } from "react";
import { DeckData, InspirationData, InspirationDeck } from "@/lib/types";

const EXAMPLE_DECKS: Omit<InspirationDeck, "id">[] = [
  {
    type: "example",
    name: "Apple Q4 2025 Earnings",
    url: "https://www.apple.com/newsroom/pdfs/fy2025-q4/FY25_Q4_Consolidated_Financial_Statements.pdf",
    styleNotes: "Minimalist, data-first, heavy use of large numbers and clean white space",
  },
  {
    type: "example",
    name: "Shopify Investor Day 2024",
    url: "https://investors.shopify.com/",
    styleNotes: "Growth-narrative, vibrant, founder-led storytelling with clear KPIs",
  },
  {
    type: "example",
    name: "Stripe Atlas Deck",
    url: "https://stripe.com/atlas",
    styleNotes: "Modern, startup-forward, strong visual hierarchy, narrative flow",
  },
  {
    type: "example",
    name: "Brookfield Investor Day",
    url: "https://bam.brookfield.com/investor-day",
    styleNotes: "Conservative, formal, TSX-listed institutional style, deep data tables",
  },
];

const STYLE_OPTIONS = [
  { value: "formal", label: "Formal / Conservative", desc: "Traditional corporate, dark backgrounds, serif fonts" },
  { value: "modern", label: "Modern / Startup", desc: "Clean white, bold typography, lots of white space" },
  { value: "data-heavy", label: "Data-Heavy", desc: "Tables, multiple charts per slide, dense but clear" },
  { value: "narrative", label: "Narrative", desc: "Story-driven, fewer data points, more context" },
  { value: "balanced", label: "Balanced", desc: "Mix of data and narrative, clean corporate" },
] as const;

const TONE_OPTIONS = [
  { value: "conservative", label: "Conservative", desc: "Cautious, measured, institutional tone" },
  { value: "growth-focused", label: "Growth-Focused", desc: "Optimistic, momentum-driven, forward-looking" },
  { value: "analytical", label: "Analytical", desc: "Precision-first, let the data speak" },
  { value: "storytelling", label: "Storytelling", desc: "Compelling narrative arc, mission-driven" },
] as const;

interface Props {
  data: DeckData;
  onUpdate: (inspiration: InspirationData) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function StepInspiration({ data, onUpdate, onNext, onBack }: Props) {
  const [decks, setDecks] = useState<InspirationDeck[]>(data.inspiration?.decks || []);
  const [style, setStyle] = useState(data.inspiration?.stylePreference || "balanced");
  const [tone, setTone] = useState(data.inspiration?.tonePreference || "growth-focused");
  const [urlInput, setUrlInput] = useState("");
  const [urlName, setUrlName] = useState("");

  function notify(d: InspirationDeck[], s: typeof style, t: typeof tone) {
    onUpdate({ decks: d, stylePreference: s, tonePreference: t });
  }

  function addExample(example: Omit<InspirationDeck, "id">) {
    const already = decks.find(d => d.url === example.url);
    if (already) return;
    const updated = [...decks, { ...example, id: Date.now().toString() }];
    setDecks(updated);
    notify(updated, style, tone);
  }

  function addUrl() {
    if (!urlInput.trim()) return;
    const updated = [
      ...decks,
      {
        id: Date.now().toString(),
        type: "url" as const,
        name: urlName.trim() || urlInput,
        url: urlInput.trim(),
      },
    ];
    setDecks(updated);
    setUrlInput("");
    setUrlName("");
    notify(updated, style, tone);
  }

  function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files || []);
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = () => {
        const updated = [
          ...decks,
          {
            id: Date.now().toString() + file.name,
            type: "upload" as const,
            name: file.name,
            fileBase64: reader.result as string,
            fileName: file.name,
          },
        ];
        setDecks(updated);
        notify(updated, style, tone);
      };
      reader.readAsDataURL(file);
    });
    e.target.value = "";
  }

  function removeItem(id: string) {
    const updated = decks.filter(d => d.id !== id);
    setDecks(updated);
    notify(updated, style, tone);
  }

  function updateStyle(s: typeof style) {
    setStyle(s);
    notify(decks, s, tone);
  }

  function updateTone(t: typeof tone) {
    setTone(t);
    notify(decks, style, t);
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <div className="mb-2">
          <h2 className="text-2xl font-bold text-gray-900">Inspiration & Style</h2>
          <p className="text-gray-500 mt-1">Optional — share decks you admire. We'll apply similar style and tone to your presentation.</p>
        </div>
        <div className="inline-block bg-blue-50 text-blue-700 text-xs font-medium px-3 py-1 rounded-full mb-6">Optional — skip anytime</div>

        {/* Style preference */}
        <div className="mb-8">
          <h3 className="text-base font-semibold text-gray-800 mb-3">Presentation Style</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {STYLE_OPTIONS.map(opt => (
              <button
                key={opt.value}
                onClick={() => updateStyle(opt.value)}
                className={`p-4 rounded-xl border text-left transition-all ${
                  style === opt.value
                    ? "border-[#1e3a5f] bg-blue-50 ring-2 ring-blue-200"
                    : "border-gray-200 hover:border-blue-300"
                }`}
              >
                <div className="font-medium text-gray-800 text-sm">{opt.label}</div>
                <div className="text-xs text-gray-500 mt-1">{opt.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Tone preference */}
        <div className="mb-8">
          <h3 className="text-base font-semibold text-gray-800 mb-3">Tone</h3>
          <div className="grid grid-cols-2 gap-3">
            {TONE_OPTIONS.map(opt => (
              <button
                key={opt.value}
                onClick={() => updateTone(opt.value)}
                className={`p-4 rounded-xl border text-left transition-all ${
                  tone === opt.value
                    ? "border-[#1e3a5f] bg-blue-50 ring-2 ring-blue-200"
                    : "border-gray-200 hover:border-blue-300"
                }`}
              >
                <div className="font-medium text-gray-800 text-sm">{opt.label}</div>
                <div className="text-xs text-gray-500 mt-1">{opt.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Example decks */}
        <div className="mb-8">
          <h3 className="text-base font-semibold text-gray-800 mb-3">Example Reference Decks</h3>
          <p className="text-xs text-gray-400 mb-3">Click to add as a style reference:</p>
          <div className="grid grid-cols-2 gap-3">
            {EXAMPLE_DECKS.map(ex => {
              const isAdded = decks.some(d => d.url === ex.url);
              return (
                <button
                  key={ex.url}
                  onClick={() => addExample(ex)}
                  disabled={isAdded}
                  className={`p-4 rounded-xl border text-left transition-all ${
                    isAdded
                      ? "border-green-300 bg-green-50"
                      : "border-gray-200 hover:border-blue-300 hover:bg-blue-50"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="font-medium text-gray-800 text-sm">{ex.name}</div>
                    {isAdded && <span className="text-green-500 text-lg shrink-0">✓</span>}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">{ex.styleNotes}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Upload + URL input */}
        <div className="grid grid-cols-2 gap-6 mb-8">
          <div>
            <h3 className="text-base font-semibold text-gray-800 mb-3">Upload a Deck</h3>
            <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-xl p-6 cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-all">
              <svg className="w-8 h-8 text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              <span className="text-sm text-gray-500">Upload PDF or PPTX</span>
              <span className="text-xs text-gray-400 mt-1">Up to 3 files</span>
              <input type="file" accept=".pdf,.pptx,.ppt" multiple className="hidden" onChange={handleFileUpload} />
            </label>
          </div>
          <div>
            <h3 className="text-base font-semibold text-gray-800 mb-3">Or Paste a URL</h3>
            <div className="space-y-2">
              <input
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="https://investors.shopify.com/..."
                value={urlInput}
                onChange={e => setUrlInput(e.target.value)}
              />
              <input
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Label (optional)"
                value={urlName}
                onChange={e => setUrlName(e.target.value)}
              />
              <button
                onClick={addUrl}
                disabled={!urlInput.trim()}
                className="w-full py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm rounded-lg font-medium disabled:opacity-40 transition-all"
              >
                Add URL
              </button>
            </div>
          </div>
        </div>

        {/* Added items */}
        {decks.length > 0 && (
          <div className="mb-8">
            <h3 className="text-sm font-semibold text-gray-700 mb-2">Style References Noted ({decks.length})</h3>
            <div className="space-y-2">
              {decks.map(deck => (
                <div key={deck.id} className="flex items-center gap-3 bg-gray-50 rounded-lg px-4 py-2.5 border border-gray-200">
                  <span className="text-lg">{deck.type === "upload" ? "📎" : deck.type === "example" ? "📊" : "🔗"}</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-gray-800 truncate">{deck.name}</div>
                    {deck.styleNotes && <div className="text-xs text-gray-400 truncate">{deck.styleNotes}</div>}
                    {deck.url && !deck.styleNotes && <div className="text-xs text-gray-400 truncate">{deck.url}</div>}
                  </div>
                  <button onClick={() => removeItem(deck.id)} className="text-gray-400 hover:text-red-400 text-lg">×</button>
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-400 mt-2">
              ✨ Style preferences applied to generated deck. Full AI-powered style matching coming in v2.
            </p>
          </div>
        )}

        <div className="mt-6 flex justify-between">
          <button onClick={onBack} className="px-6 py-2.5 border border-gray-300 rounded-xl text-gray-600 hover:bg-gray-50 transition-all">
            ← Back
          </button>
          <button onClick={onNext} className="px-8 py-3 bg-[#1e3a5f] text-white rounded-xl font-semibold hover:bg-[#163050] transition-all">
            Next: Financial Data →
          </button>
        </div>
      </div>
    </div>
  );
}
