"use client";

import { useCart } from "@/lib/cart-context";
import { COMPARE_MAX, useCompare } from "@/lib/compare-store";

export default function CompareButton({ code, name, className = "", label = false }: { code: number; name: string; className?: string; label?: boolean }) {
  const { has, toggle } = useCompare();
  const { showToast } = useCart();
  const on = has(code);
  return (
    <button
      type="button"
      className={`fav cmp ${on ? "is-on" : ""} ${label ? "with-label" : ""} ${className}`}
      aria-pressed={on}
      aria-label={on ? `حذف ${name} از مقایسه` : `افزودن ${name} به مقایسه`}
      title={on ? "حذف از مقایسه" : "افزودن به مقایسه"}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        if (!toggle(code)) showToast(`حداکثر ${COMPARE_MAX.toLocaleString("fa-IR")} کالا را می‌توان هم‌زمان مقایسه کرد`);
      }}
    >
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M7 4v16M4 7l3-3 3 3M17 20V4m-3 13 3 3 3-3" />
      </svg>
      {label && <span>{on ? "در مقایسه" : "مقایسه"}</span>}
    </button>
  );
}
