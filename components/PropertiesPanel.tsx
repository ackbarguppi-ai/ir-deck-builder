"use client";

import { useState } from "react";
import { Slide, MetricCard, SegmentData, TeamMember, QuarterlyData } from "@/lib/types";
import AIAssistModal from "./AIAssistModal";
import { Sparkles, Plus, Trash2 } from "lucide-react";

interface Props {
  slide: Slide;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  onUpdate: (updates: Partial<Slide>) => void;
  onColorChange: (colors: { primaryColor?: string; secondaryColor?: string; accentColor?: string }) => void;
}

export default function PropertiesPanel({ slide, primaryColor, secondaryColor, accentColor, onUpdate, onColorChange }: Props) {
  const [showAI, setShowAI] = useState(false);

  const hasMetrics = ["financialHighlights", "keyMetrics", "customerMetrics"].includes(slide.type);
  const hasChart = slide.type === "revenueChart";
  const hasSegments = slide.type === "segmentBreakdown";
  const hasBullets = ["agenda", "strategicPriorities", "guidanceOutlook", "marketOpportunity"].includes(slide.type);
  const hasTeam = slide.type === "managementTeam";
  const hasSubtitle = !["safeHarbor", "appendix"].includes(slide.type);
  const hasBody = ["safeHarbor", "appendix", "productUpdate"].includes(slide.type);

  return (
    <div className="p-4 space-y-5 text-sm">
      {/* Title */}
      <div>
        <label className="block text-xs font-medium text-gray-500 mb-1">Title</label>
        <input
          type="text"
          value={slide.title}
          onChange={(e) => onUpdate({ title: e.target.value })}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Subtitle */}
      {hasSubtitle && (
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">Subtitle</label>
          <input
            type="text"
            value={slide.subtitle || ""}
            onChange={(e) => onUpdate({ subtitle: e.target.value })}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      )}

      {/* Body */}
      {hasBody && (
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">Body Text</label>
          <textarea
            value={slide.body || ""}
            onChange={(e) => onUpdate({ body: e.target.value })}
            rows={4}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      )}

      {/* Metrics Editor */}
      {hasMetrics && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-medium text-gray-500">Metrics</label>
            <button
              onClick={() => {
                const m = slide.metrics || [];
                onUpdate({ metrics: [...m, { label: "Metric", value: "$0", change: "0%", positive: true }] });
              }}
              className="text-blue-600 hover:text-blue-800"
            >
              <Plus size={14} />
            </button>
          </div>
          {(slide.metrics || []).map((m, i) => (
            <div key={i} className="bg-gray-50 rounded-lg p-3 mb-2 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-400">Metric {i + 1}</span>
                <button
                  onClick={() => {
                    const newMetrics = [...(slide.metrics || [])];
                    newMetrics.splice(i, 1);
                    onUpdate({ metrics: newMetrics });
                  }}
                  className="text-red-400 hover:text-red-600"
                >
                  <Trash2 size={12} />
                </button>
              </div>
              <input
                type="text"
                value={m.label}
                onChange={(e) => {
                  const newMetrics = [...(slide.metrics || [])] as MetricCard[];
                  newMetrics[i] = { ...newMetrics[i], label: e.target.value };
                  onUpdate({ metrics: newMetrics });
                }}
                placeholder="Label"
                className="w-full border border-gray-300 rounded px-2 py-1 text-xs"
              />
              <div className="flex gap-2">
                <input
                  type="text"
                  value={m.value}
                  onChange={(e) => {
                    const newMetrics = [...(slide.metrics || [])] as MetricCard[];
                    newMetrics[i] = { ...newMetrics[i], value: e.target.value };
                    onUpdate({ metrics: newMetrics });
                  }}
                  placeholder="Value"
                  className="flex-1 border border-gray-300 rounded px-2 py-1 text-xs"
                />
                <input
                  type="text"
                  value={m.change}
                  onChange={(e) => {
                    const newMetrics = [...(slide.metrics || [])] as MetricCard[];
                    newMetrics[i] = { ...newMetrics[i], change: e.target.value };
                    onUpdate({ metrics: newMetrics });
                  }}
                  placeholder="Change"
                  className="w-24 border border-gray-300 rounded px-2 py-1 text-xs"
                />
              </div>
              <label className="flex items-center gap-2 text-xs text-gray-600">
                <input
                  type="checkbox"
                  checked={m.positive}
                  onChange={(e) => {
                    const newMetrics = [...(slide.metrics || [])] as MetricCard[];
                    newMetrics[i] = { ...newMetrics[i], positive: e.target.checked };
                    onUpdate({ metrics: newMetrics });
                  }}
                  className="rounded"
                />
                Positive change
              </label>
            </div>
          ))}
        </div>
      )}

      {/* Chart Data Editor */}
      {hasChart && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-medium text-gray-500">Chart Data</label>
            <button
              onClick={() => {
                const d = slide.chartData || [];
                onUpdate({ chartData: [...d, { period: "Q1", revenue: 0 }] });
              }}
              className="text-blue-600 hover:text-blue-800"
            >
              <Plus size={14} />
            </button>
          </div>
          {(slide.chartData || []).map((d, i) => (
            <div key={i} className="flex gap-2 mb-2 items-center">
              <input
                type="text"
                value={d.period}
                onChange={(e) => {
                  const newData = [...(slide.chartData || [])] as QuarterlyData[];
                  newData[i] = { ...newData[i], period: e.target.value };
                  onUpdate({ chartData: newData });
                }}
                placeholder="Period"
                className="flex-1 border border-gray-300 rounded px-2 py-1 text-xs"
              />
              <input
                type="number"
                value={d.revenue}
                onChange={(e) => {
                  const newData = [...(slide.chartData || [])] as QuarterlyData[];
                  newData[i] = { ...newData[i], revenue: Number(e.target.value) };
                  onUpdate({ chartData: newData });
                }}
                placeholder="Revenue"
                className="w-20 border border-gray-300 rounded px-2 py-1 text-xs"
              />
              <button
                onClick={() => {
                  const newData = [...(slide.chartData || [])];
                  newData.splice(i, 1);
                  onUpdate({ chartData: newData });
                }}
                className="text-red-400 hover:text-red-600"
              >
                <Trash2 size={12} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Segment Editor */}
      {hasSegments && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-medium text-gray-500">Segments</label>
            <button
              onClick={() => {
                const s = slide.segments || [];
                onUpdate({ segments: [...s, { name: "Segment", value: 0, color: "#6366f1" }] });
              }}
              className="text-blue-600 hover:text-blue-800"
            >
              <Plus size={14} />
            </button>
          </div>
          {(slide.segments || []).map((s, i) => (
            <div key={i} className="flex gap-2 mb-2 items-center">
              <input
                type="text"
                value={s.name}
                onChange={(e) => {
                  const newSegs = [...(slide.segments || [])] as SegmentData[];
                  newSegs[i] = { ...newSegs[i], name: e.target.value };
                  onUpdate({ segments: newSegs });
                }}
                placeholder="Name"
                className="flex-1 border border-gray-300 rounded px-2 py-1 text-xs"
              />
              <input
                type="number"
                value={s.value}
                onChange={(e) => {
                  const newSegs = [...(slide.segments || [])] as SegmentData[];
                  newSegs[i] = { ...newSegs[i], value: Number(e.target.value) };
                  onUpdate({ segments: newSegs });
                }}
                placeholder="%"
                className="w-16 border border-gray-300 rounded px-2 py-1 text-xs"
              />
              <input
                type="color"
                value={s.color}
                onChange={(e) => {
                  const newSegs = [...(slide.segments || [])] as SegmentData[];
                  newSegs[i] = { ...newSegs[i], color: e.target.value };
                  onUpdate({ segments: newSegs });
                }}
                className="w-8 h-6 rounded border border-gray-300 cursor-pointer"
              />
              <button
                onClick={() => {
                  const newSegs = [...(slide.segments || [])];
                  newSegs.splice(i, 1);
                  onUpdate({ segments: newSegs });
                }}
                className="text-red-400 hover:text-red-600"
              >
                <Trash2 size={12} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Bullets Editor */}
      {hasBullets && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-medium text-gray-500">Items</label>
            <button
              onClick={() => {
                const b = slide.bullets || [];
                onUpdate({ bullets: [...b, "New item"] });
              }}
              className="text-blue-600 hover:text-blue-800"
            >
              <Plus size={14} />
            </button>
          </div>
          {(slide.bullets || []).map((b, i) => (
            <div key={i} className="flex gap-2 mb-2 items-center">
              <input
                type="text"
                value={b}
                onChange={(e) => {
                  const newBullets = [...(slide.bullets || [])];
                  newBullets[i] = e.target.value;
                  onUpdate({ bullets: newBullets });
                }}
                className="flex-1 border border-gray-300 rounded px-2 py-1 text-xs"
              />
              <button
                onClick={() => {
                  const newBullets = [...(slide.bullets || [])];
                  newBullets.splice(i, 1);
                  onUpdate({ bullets: newBullets });
                }}
                className="text-red-400 hover:text-red-600"
              >
                <Trash2 size={12} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Team Editor */}
      {hasTeam && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-medium text-gray-500">Team Members</label>
            <button
              onClick={() => {
                const t = slide.teamMembers || [];
                onUpdate({ teamMembers: [...t, { name: "Name", title: "Title", bio: "Bio" }] });
              }}
              className="text-blue-600 hover:text-blue-800"
            >
              <Plus size={14} />
            </button>
          </div>
          {(slide.teamMembers || []).map((m, i) => (
            <div key={i} className="bg-gray-50 rounded-lg p-3 mb-2 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-400">Member {i + 1}</span>
                <button
                  onClick={() => {
                    const newMembers = [...(slide.teamMembers || [])];
                    newMembers.splice(i, 1);
                    onUpdate({ teamMembers: newMembers });
                  }}
                  className="text-red-400 hover:text-red-600"
                >
                  <Trash2 size={12} />
                </button>
              </div>
              <input
                type="text"
                value={m.name}
                onChange={(e) => {
                  const newMembers = [...(slide.teamMembers || [])] as TeamMember[];
                  newMembers[i] = { ...newMembers[i], name: e.target.value };
                  onUpdate({ teamMembers: newMembers });
                }}
                placeholder="Name"
                className="w-full border border-gray-300 rounded px-2 py-1 text-xs"
              />
              <input
                type="text"
                value={m.title}
                onChange={(e) => {
                  const newMembers = [...(slide.teamMembers || [])] as TeamMember[];
                  newMembers[i] = { ...newMembers[i], title: e.target.value };
                  onUpdate({ teamMembers: newMembers });
                }}
                placeholder="Title"
                className="w-full border border-gray-300 rounded px-2 py-1 text-xs"
              />
              <textarea
                value={m.bio}
                onChange={(e) => {
                  const newMembers = [...(slide.teamMembers || [])] as TeamMember[];
                  newMembers[i] = { ...newMembers[i], bio: e.target.value };
                  onUpdate({ teamMembers: newMembers });
                }}
                placeholder="Bio"
                rows={2}
                className="w-full border border-gray-300 rounded px-2 py-1 text-xs"
              />
            </div>
          ))}
        </div>
      )}

      {/* Non-GAAP toggle */}
      <label className="flex items-center gap-2 text-xs text-gray-600">
        <input
          type="checkbox"
          checked={slide.isNonGAAP || false}
          onChange={(e) => onUpdate({ isNonGAAP: e.target.checked })}
          className="rounded"
        />
        Non-GAAP measures
        {slide.isNonGAAP && (
          <span className="px-1.5 py-0.5 bg-orange-100 text-orange-800 text-[10px] font-semibold rounded">Non-GAAP</span>
        )}
      </label>

      {/* Color Theme */}
      <div className="border-t border-gray-200 pt-4">
        <label className="text-xs font-medium text-gray-500 block mb-2">Color Theme</label>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={primaryColor}
              onChange={(e) => onColorChange({ primaryColor: e.target.value })}
              className="w-8 h-6 rounded border border-gray-300 cursor-pointer"
            />
            <span className="text-xs text-gray-500">Primary</span>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={secondaryColor}
              onChange={(e) => onColorChange({ secondaryColor: e.target.value })}
              className="w-8 h-6 rounded border border-gray-300 cursor-pointer"
            />
            <span className="text-xs text-gray-500">Secondary</span>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={accentColor}
              onChange={(e) => onColorChange({ accentColor: e.target.value })}
              className="w-8 h-6 rounded border border-gray-300 cursor-pointer"
            />
            <span className="text-xs text-gray-500">Accent</span>
          </div>
        </div>
      </div>

      {/* AI Button */}
      <button
        onClick={() => setShowAI(true)}
        className="w-full flex items-center justify-center gap-2 bg-amber-50 text-amber-700 border border-amber-200 rounded-lg py-2.5 text-sm font-medium hover:bg-amber-100 transition-colors"
      >
        <Sparkles size={16} />
        AI Talking Points
      </button>

      {showAI && <AIAssistModal slideType={slide.type} onClose={() => setShowAI(false)} />}
    </div>
  );
}
