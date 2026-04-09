"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { Deck, Slide } from "./types";

function loadFromStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function useDecks() {
  const [decks, setDecks] = useState<Deck[]>([]);
  const [currentDeckId, setCurrentDeckIdState] = useState<string | null>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setDecks(loadFromStorage<Deck[]>("ir_decks", []));
    setCurrentDeckIdState(loadFromStorage<string | null>("ir_current_deck", null));
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      localStorage.setItem("ir_decks", JSON.stringify(decks));
    }, 500);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [decks, loaded]);

  useEffect(() => {
    if (!loaded) return;
    if (currentDeckId) {
      localStorage.setItem("ir_current_deck", JSON.stringify(currentDeckId));
    } else {
      localStorage.removeItem("ir_current_deck");
    }
  }, [currentDeckId, loaded]);

  const currentDeck = decks.find((d) => d.id === currentDeckId) || null;

  const createDeck = useCallback((deck: Deck) => {
    setDecks((prev) => [...prev, deck]);
    setCurrentDeckIdState(deck.id);
  }, []);

  const updateDeck = useCallback((updated: Deck) => {
    setDecks((prev) => prev.map((d) => (d.id === updated.id ? { ...updated, updatedAt: new Date().toISOString() } : d)));
  }, []);

  const deleteDeck = useCallback((id: string) => {
    setDecks((prev) => prev.filter((d) => d.id !== id));
    setCurrentDeckIdState((prev) => (prev === id ? null : prev));
  }, []);

  const setCurrentDeck = useCallback((id: string | null) => {
    setCurrentDeckIdState(id);
  }, []);

  const updateSlide = useCallback((deckId: string, slideId: string, updates: Partial<Slide>) => {
    setDecks((prev) =>
      prev.map((d) =>
        d.id === deckId
          ? {
              ...d,
              updatedAt: new Date().toISOString(),
              slides: d.slides.map((s) => (s.id === slideId ? { ...s, ...updates } : s)),
            }
          : d
      )
    );
  }, []);

  const addSlide = useCallback((deckId: string, slide: Slide, index?: number) => {
    setDecks((prev) =>
      prev.map((d) => {
        if (d.id !== deckId) return d;
        const newSlides = [...d.slides];
        if (index !== undefined) {
          newSlides.splice(index, 0, slide);
        } else {
          newSlides.push(slide);
        }
        return { ...d, updatedAt: new Date().toISOString(), slides: newSlides };
      })
    );
  }, []);

  const removeSlide = useCallback((deckId: string, slideId: string) => {
    setDecks((prev) =>
      prev.map((d) =>
        d.id === deckId
          ? { ...d, updatedAt: new Date().toISOString(), slides: d.slides.filter((s) => s.id !== slideId) }
          : d
      )
    );
  }, []);

  const reorderSlides = useCallback((deckId: string, startIndex: number, endIndex: number) => {
    setDecks((prev) =>
      prev.map((d) => {
        if (d.id !== deckId) return d;
        const newSlides = [...d.slides];
        const [moved] = newSlides.splice(startIndex, 1);
        newSlides.splice(endIndex, 0, moved);
        return { ...d, updatedAt: new Date().toISOString(), slides: newSlides };
      })
    );
  }, []);

  return {
    decks,
    currentDeck,
    createDeck,
    updateDeck,
    deleteDeck,
    setCurrentDeck,
    updateSlide,
    addSlide,
    removeSlide,
    reorderSlides,
  };
}
