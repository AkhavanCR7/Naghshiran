"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import ProductImage from "@/components/ProductImage";
import type { ProductForCard } from "@/components/ProductCard";
import { useCompare } from "@/lib/compare-store";
import { displayCode, faNum } from "@/lib/format";

const specsOf = (d: string) => d.replace(/^کد محصول:[^—]*—\s*/, "").split(/\s*\|\s*|\n+/).map((s) => s.trim()).filter(Boolean);

/** Side-by-side comparison of up to four products (price, stock, category and every listed feature). */
export default function CompareView() {
  const { ids, toggle, clear } = useCompare();
  const [all, setAll] = useState<ProductForCard[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let live = true;
    fetch("/api/products")
      .then((r) => r.json())
      .then((d: { products?: ProductForCard[] }) => { if (live) setAll(Array.isArray(d.products) ? d.products : []); })
      .catch(() => { if (live) setFailed(true); });
    return () => { live = false; };
  }, []);

  const items = useMemo(() => (all ? ids.map((c) => all.find((p) => p.code === c)).filter((p): p is ProductForCard => Boolean(p)) : []), [all, ids]);
  const cheapest = useMemo(() => {
    const priced = items.filter((p) => p.price > 0);
    return priced.length > 1 ? Math.min(...priced.map((p) => p.price)) : 0;
  }, [items]);

  if (failed) return <div className="panel"><p className="ab-msg bad">بارگذاری کالاها ممکن نشد؛ دوباره تلاش کنید.</p></div>;
  if (ids.length === 0)
    return (
      <div className="panel cmp-empty">
        <h1 className="nq-h">مقایسه‌ی کالاها</h1>
        <p>هنوز کالایی برای مقایسه انتخاب نشده است. روی دکمه‌ی مقایسه (دو فلش) در کارت هر محصول بزنید؛ تا ۴ کالا را می‌توانید کنار هم ببینید.</p>
        <Link href="/#shop" className="pc-btn" style={{ width: "auto", paddingInline: 28 }}>رفتن به فروشگاه</Link>
      </div>
    );
  if (!all) return <div className="panel"><p className="ab-hint">در حال بارگذاری ...</p></div>;

  const rows: { label: string; cell: (p: ProductForCard) => React.ReactNode }[] = [
    { label: "قیمت", cell: (p) => (p.price > 0 ? <><b className="cmp-price">{faNum(p.price)}</b> تومان{cheapest && p.price === cheapest ? <i className="cmp-best">ارزان‌ترین</i> : null}{p.discountPercent ? <small className="cmp-off">{faNum(p.discountPercent)}٪ تخفیف</small> : null}</> : "استعلامی") },
    { label: "وضعیت", cell: (p) => (p.stock > 0 ? <span className="tag-ok cmp-tag">{p.stock <= 3 ? `تنها ${faNum(p.stock)} عدد` : "موجود"}</span> : <span className="tag-bad cmp-tag">ناموجود</span>) },
    { label: "دسته‌بندی", cell: (p) => p.category ?? "—" },
    { label: "کد کالا", cell: (p) => displayCode(p.code) },
    { label: "مشخصات", cell: (p) => <ul className="cmp-specs">{specsOf(p.description).map((s) => <li key={s}>{s}</li>)}</ul> },
  ];

  return (
    <section aria-labelledby="cmp-title">
      <div className="st"><h1 id="cmp-title">مقایسه‌ی کالاها</h1><button type="button" className="nq-more" onClick={clear}>پاک کردن همه</button></div>
      <div className="cmp-scroll panel" style={{ padding: 0 }}>
        <table className="cmp-table">
          <thead>
            <tr>
              <th scope="col" />
              {items.map((p) => (
                <th key={p.code} scope="col">
                  <Link href={`/products/${p.code}`} className="cmp-head">
                    <span className="cmp-img"><ProductImage code={p.code} name={p.name} imageUrl={p.imageUrl} width={180} height={180} className="pc-im" /></span>
                    <b>{p.name}</b>
                  </Link>
                  <button type="button" className="nq-more" onClick={() => toggle(p.code)}>حذف از مقایسه</button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label}>
                <th scope="row">{r.label}</th>
                {items.map((p) => <td key={p.code}>{r.cell(p)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
