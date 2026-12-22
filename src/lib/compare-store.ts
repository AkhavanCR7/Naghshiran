"use client";

import { useCallback, useSyncExternalStore } from "react";

/** Products picked for side-by-side comparison (kept in this browser, at most four). */
const KEY = "nq-compare";
export const COMPARE_MAX = 4;
const EMPTY: number[] = [];
let cache: number[] | undefined;
let wired = false;
const listeners = new Set<() => void>();

function read(): number[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(v) ? v.filter((x): x is number => Number.isInteger(x)).slice(0, COMPARE_MAX) : [];
  } catch {
    return [];
  }
}
const load = () => (cache ??= read());
function write(value: number[]) {
  cache = value;
  try { localStorage.setItem(KEY, JSON.stringify(value)); } catch { /* storage blocked: list lasts for this visit only */ }
  listeners.forEach((l) => l());
}
function subscribe(cb: () => void) {
  listeners.add(cb);
  if (!wired) {
    wired = true;
    window.addEventListener("storage", () => { cache = undefined; listeners.forEach((l) => l()); });
  }
  return () => { listeners.delete(cb); };
}

export function useCompare() {
  const ids = useSyncExternalStore(subscribe, load, () => EMPTY);
  /** Returns false when the list is already full. */
  const toggle = useCallback((code: number): boolean => {
    const cur = load();
    if (cur.includes(code)) { write(cur.filter((c) => c !== code)); return true; }
    if (cur.length >= COMPARE_MAX) return false;
    write([...cur, code]);
    return true;
  }, []);
  const clear = useCallback(() => write([]), []);
  return { ids, has: (code: number) => ids.includes(code), toggle, clear };
}
