import { Decision } from "./types";

const STORAGE_KEY = "decision-helper-decisions";

export function getDecisions(): Decision[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveDecision(decision: Decision): void {
  const decisions = getDecisions();
  const idx = decisions.findIndex((d) => d.id === decision.id);
  if (idx >= 0) {
    decisions[idx] = decision;
  } else {
    decisions.unshift(decision);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(decisions));
}

export function getDecision(id: string): Decision | null {
  const decisions = getDecisions();
  return decisions.find((d) => d.id === id) || null;
}

export function deleteDecision(id: string): void {
  const decisions = getDecisions().filter((d) => d.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(decisions));
}

export function toggleFavorite(id: string): void {
  const decisions = getDecisions();
  const idx = decisions.findIndex((d) => d.id === id);
  if (idx >= 0) {
    decisions[idx].isFavorite = !decisions[idx].isFavorite;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(decisions));
  }
}

export function updateDecisionStatus(id: string, status: "active" | "completed"): void {
  const decisions = getDecisions();
  const idx = decisions.findIndex((d) => d.id === id);
  if (idx >= 0) {
    decisions[idx].status = status;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(decisions));
  }
}

export function generateId(): string {
  return Math.random().toString(36).slice(2, 10);
}
