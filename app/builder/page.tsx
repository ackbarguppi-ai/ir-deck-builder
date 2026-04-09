"use client";

import { useState, useEffect, useCallback, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { DragDropContext, Droppable, Draggable, DropResult } from "@hello-pangea/dnd";
import { useDecks } from "@/lib/useDecks";
import { TEMPLATES } from "@/lib/templates";
import { exportDeckToPPTX } from "@/lib/exportPPTX";
import { Deck, Slide, SlideType } from "@/lib/types";
import SlideRenderer from "@/components/SlideRenderer";
import SlideThumbnail from "@/components/SlideThumbnail";
import PropertiesPanel from "@/components/PropertiesPanel";
import PresentationMode from "@/components/PresentationMode";
import { Plus, Play, FileDown, Printer, Settings, ChevronDown } from "lucide-react";

const SLIDE_TYPES: { type: SlideType; label: string }[] = [
  { type: "title", label: "Title Slide" },
  { type: "safeHarbor", label: "Safe Harbor" },
  { type: "agenda", label: "Agenda" },
  { type: "financialHighlights", label: "Financial Highlights" },
  { type: "revenueChart", label: "Revenue Chart" },
  { type: "segmentBreakdown", label: "Segment Breakdown" },
  { type: "keyMetrics", label: "Key Metrics" },
  { type: "strategicPriorities", label: "Strategic Priorities" },
  { type: "marketOpportunity", label: "Market Opportunity" },
  { type: "productUpdate", label: "Product Update" },
  { type: "customerMetrics", label: "Customer Metrics" },
  { type: "guidanceOutlook", label: "Guidance & Outlook" },
  { type: "managementTeam", label: "Management Team" },
  { type: "qAndA", label: "Q&A" },
  { type: "appendix", label: "Appendix" },
];

function BuilderContent() {
  const searchParams = useSearchParams();
  const { decks, currentDeck, createDeck, updateDeck, updateSlide, addSlide, removeSlide, reorderSlides, setCurrentDeck } = useDecks();

  const [selectedSlideId, setSelectedSlideId] = useState<string | null>(null);
  const [showAddMenu, setShowAddMenu] = useState(false);
  const [showPresentation, setShowPresentation] = useState(false);
  const [deckName, setDeckName] = useState("");

  // Load template or existing deck on mount
  useEffect(() => {
    const templateId = searchParams.get("template");
    if (templateId) {
      const template = TEMPLATES.find((t) => t.id === templateId);
      if (template) {
        const isQE = templateId === "quarterlyEarnings";
        const newDeck: Deck = {
          id: Math.random().toString(36).substring(2, 10),
          name: template.name,
          company: isQE ? "Acme Corp" : "Your Company",
          ticker: isQE ? "ACME" : "",
          primaryColor: "#1e3a5f",
          secondaryColor: "#2563eb",
          accentColor: "#f59e0b",
          currency: "USD",
          fiscalYearEnd: "December",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          slides: template.slides.map((s) => ({ ...s, id: Math.random().toString(36).substring(2, 10) })),
        };
        createDeck(newDeck);
        setDeckName(newDeck.name);
        if (newDeck.slides.length > 0) {
          setSelectedSlideId(newDeck.slides[0].id);
        }
        return;
      }
    }
    if (currentDeck) {
      setDeckName(currentDeck.name);
      if (currentDeck.slides.length > 0 && !selectedSlideId) {
        setSelectedSlideId(currentDeck.slides[0].id);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  // Sync deckName
  useEffect(() => {
    if (currentDeck) setDeckName(currentDeck.name);
  }, [currentDeck?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  // Create blank deck if none exists
  useEffect(() => {
    if (decks.length === 0 && !searchParams.get("template")) {
      const newDeck: Deck = {
        id: Math.random().toString(36).substring(2, 10),
        name: "Untitled Deck",
        company: "Your Company",
        ticker: "",
        primaryColor: "#1e3a5f",
        secondaryColor: "#2563eb",
        accentColor: "#f59e0b",
        currency: "USD",
        fiscalYearEnd: "December",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        slides: [{ id: Math.random().toString(36).substring(2, 10), type: "title", title: "Untitled Presentation" }],
      };
      createDeck(newDeck);
      setDeckName(newDeck.name);
      setSelectedSlideId(newDeck.slides[0].id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [decks.length]);

  const deck = currentDeck;
  const selectedSlide = deck?.slides.find((s) => s.id === selectedSlideId) || null;

  const handleDragEnd = useCallback(
    (result: DropResult) => {
      if (!result.destination || !deck) return;
      reorderSlides(deck.id, result.source.index, result.destination.index);
    },
    [deck, reorderSlides]
  );

  const handleAddSlide = (type: SlideType) => {
    if (!deck) return;
    const newSlide: Slide = {
      id: Math.random().toString(36).substring(2, 10),
      type,
      title: SLIDE_TYPES.find((t) => t.type === type)?.label || "New Slide",
    };
    addSlide(deck.id, newSlide);
    setSelectedSlideId(newSlide.id);
    setShowAddMenu(false);
  };

  const handleUpdateSlide = (updates: Partial<Slide>) => {
    if (!deck || !selectedSlideId) return;
    updateSlide(deck.id, selectedSlideId, updates);
  };

  const handleColorChange = (colors: { primaryColor?: string; secondaryColor?: string; accentColor?: string }) => {
    if (!deck) return;
    updateDeck({ ...deck, ...colors });
  };

  const handleDeckNameBlur = () => {
    if (!deck) return;
    updateDeck({ ...deck, name: deckName });
  };

  const handleExportPPTX = async () => {
    if (!deck) return;
    await exportDeckToPPTX(deck);
  };

  const handlePrint = () => {
    window.print();
  };

  if (!deck) {
    return <div className="flex items-center justify-center h-[calc(100vh-3.5rem)] text-gray-400">Loading...</div>;
  }

  return (
    <div className="flex h-[calc(100vh-3.5rem)] overflow-hidden print:block">
      {/* LEFT PANEL */}
      <div className="w-72 bg-slate-100 border-r border-gray-200 flex flex-col print:hidden">
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="font-semibold text-sm text-gray-700">Slides</h2>
          <div className="relative">
            <button
              onClick={() => setShowAddMenu(!showAddMenu)}
              className="flex items-center gap-1 bg-[#1e3a5f] text-white text-xs px-3 py-1.5 rounded-lg hover:bg-[#2a4f7f]"
            >
              <Plus size={14} />
              Add
              <ChevronDown size={12} />
            </button>
            {showAddMenu && (
              <div className="absolute right-0 top-full mt-1 w-56 bg-white rounded-lg shadow-xl border border-gray-200 z-20 max-h-80 overflow-y-auto">
                {SLIDE_TYPES.map((st) => (
                  <button
                    key={st.type}
                    onClick={() => handleAddSlide(st.type)}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          <DragDropContext onDragEnd={handleDragEnd}>
            <Droppable droppableId="slides">
              {(provided) => (
                <div ref={provided.innerRef} {...provided.droppableProps} className="space-y-2">
                  {deck.slides.map((slide, index) => (
                    <Draggable key={slide.id} draggableId={slide.id} index={index}>
                      {(dragProvided) => (
                        <div
                          ref={dragProvided.innerRef}
                          {...dragProvided.draggableProps}
                          {...dragProvided.dragHandleProps}
                        >
                          <SlideThumbnail
                            slide={slide}
                            index={index}
                            isSelected={slide.id === selectedSlideId}
                            onSelect={() => setSelectedSlideId(slide.id)}
                            onDelete={() => {
                              removeSlide(deck.id, slide.id);
                              if (selectedSlideId === slide.id) {
                                const remaining = deck.slides.filter((s) => s.id !== slide.id);
                                setSelectedSlideId(remaining.length > 0 ? remaining[0].id : null);
                              }
                            }}
                          />
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>
        </div>
      </div>

      {/* CENTER PANEL */}
      <div className="flex-1 bg-slate-200 flex flex-col min-w-0">
        {/* Toolbar */}
        <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center gap-4 print:hidden">
          <input
            type="text"
            value={deckName}
            onChange={(e) => setDeckName(e.target.value)}
            onBlur={handleDeckNameBlur}
            className="text-lg font-bold text-gray-900 bg-transparent border-none focus:outline-none focus:ring-0 min-w-0 flex-1"
          />
          <button
            onClick={() => setShowPresentation(true)}
            className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-900 px-3 py-1.5 rounded-lg hover:bg-gray-100"
          >
            <Play size={14} />
            Preview
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-900 px-3 py-1.5 rounded-lg hover:bg-gray-100"
          >
            <Printer size={14} />
            PDF
          </button>
          <button
            onClick={handleExportPPTX}
            className="flex items-center gap-1.5 text-sm bg-[#1e3a5f] text-white px-4 py-1.5 rounded-lg hover:bg-[#2a4f7f]"
          >
            <FileDown size={14} />
            PPTX
          </button>
          <a href="/settings" className="text-gray-400 hover:text-gray-600">
            <Settings size={18} />
          </a>
        </div>

        {/* Canvas */}
        <div className="flex-1 flex items-center justify-center p-8 overflow-auto">
          <div className="slide-canvas bg-white rounded-lg shadow-xl overflow-hidden">
            {selectedSlide ? (
              <SlideRenderer slide={selectedSlide} primaryColor={deck.primaryColor} />
            ) : (
              <div className="flex items-center justify-center h-full text-gray-400">
                Select a slide to edit
              </div>
            )}
          </div>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="w-80 bg-white border-l border-gray-200 overflow-y-auto print:hidden">
        <div className="p-4 border-b border-gray-200">
          <h2 className="font-semibold text-sm text-gray-700">Slide Properties</h2>
        </div>
        {selectedSlide ? (
          <PropertiesPanel
            slide={selectedSlide}
            primaryColor={deck.primaryColor}
            secondaryColor={deck.secondaryColor}
            accentColor={deck.accentColor}
            onUpdate={handleUpdateSlide}
            onColorChange={handleColorChange}
          />
        ) : (
          <div className="p-4 text-sm text-gray-400">Select a slide to edit its properties</div>
        )}
      </div>

      {/* Presentation Mode */}
      {showPresentation && (
        <PresentationMode
          slides={deck.slides}
          primaryColor={deck.primaryColor}
          initialIndex={deck.slides.findIndex((s) => s.id === selectedSlideId)}
          onClose={() => setShowPresentation(false)}
        />
      )}
    </div>
  );
}

export default function BuilderPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-[calc(100vh-3.5rem)] text-gray-400">Loading...</div>}>
      <BuilderContent />
    </Suspense>
  );
}
