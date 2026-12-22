"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import ProductImage from "@/components/ProductImage";
import { isMainCategory } from "@/lib/category-order";
import { faNum } from "@/lib/format";

export type MegaCategory = { name: string; count: number; code?: number; imageUrl?: string };

/** "دسته‌بندی تجهیزات" drop-down (Digikala-style): main instruments first, then accessories, each with a product photo. */
export default function MegaMenu({ categories }: { categories: MegaCategory[] }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const away = (e: PointerEvent) => { if (box.current && !box.current.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", away); document.removeEventListener("keydown", esc); };
  }, []);

  const hover = (state: boolean) => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(state), state ? 60 : 160);
  };

  const item = (c: MegaCategory) => (
    <Link key={c.name} href={`/category/${encodeURIComponent(c.name)}`} className="mega-item" role="menuitem" onClick={() => setOpen(false)}>
      <i>{c.code ? <ProductImage code={c.code} name={c.name} imageUrl={c.imageUrl ?? ""} width={96} height={96} className="mega-im" /> : null}</i>
      <span><b>{c.name}</b><small>{faNum(c.count)} کالا</small></span>
    </Link>
  );

  return (
    <div ref={box} className="mega" onMouseEnter={() => hover(true)} onMouseLeave={() => hover(false)}>
      <button type="button" className="mega-btn" aria-expanded={open} aria-haspopup="true" onClick={() => setOpen((v) => !v)}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10" /></svg>
        دسته‌بندی تجهیزات
      </button>
      {open && (
        <div className="mega-panel" role="menu">
          <p className="mega-h">تجهیزات اصلی</p>
          {categories.filter((c) => isMainCategory(c.name)).map(item)}
          <p className="mega-h">لوازم و ملحقات</p>
          {categories.filter((c) => !isMainCategory(c.name)).map(item)}
        </div>
      )}
    </div>
  );
}
