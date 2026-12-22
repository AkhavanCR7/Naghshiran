"use client";

import Link from "next/link";
import { useCompare } from "@/lib/compare-store";

/** Floating shortcut to the comparison page while at least one product is selected. */
export default function ComparePill() {
  const { ids, clear } = useCompare();
  if (ids.length === 0) return null;
  return (
    <div className="cmp-pill" role="region" aria-label="مقایسه کالاها">
      <Link href="/compare">مقایسه کالاها ({ids.length.toLocaleString("fa-IR")})</Link>
      <button type="button" onClick={clear} aria-label="پاک کردن مقایسه">✕</button>
    </div>
  );
}
