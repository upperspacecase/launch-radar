"use client";

import { AppState } from "./types";

const STORAGE_KEY = "launch_radar_state";

const defaultState: AppState = {
  product: null,
  communities: [],
  templates: [],
  calendar: [],
  outreach: [],
  currentStep: 0,
};

export function loadState(): AppState {
  if (typeof window === "undefined") return defaultState;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    return JSON.parse(raw) as AppState;
  } catch {
    return defaultState;
  }
}

export function saveState(state: AppState): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // localStorage full or unavailable
  }
}

export function clearState(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}

export function updateState(partial: Partial<AppState>): AppState {
  const current = loadState();
  const updated = { ...current, ...partial };
  saveState(updated);
  return updated;
}
