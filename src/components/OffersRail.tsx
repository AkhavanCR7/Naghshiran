"use client";

import { useEffect, useRef, useState } from "react";
import ProductCard, { type ProductForCard } from "@/components/ProductCard";
import { RAIL_SECONDS_PER_CARD, type SiteConfig } from "@/lib/site-config";
import { faNum } from "@/lib/format";

/** A clean, smooth product marquee inspired by modern marketplace offer strips. */
export default function OffersRail({ products, speed = "slow" }: { products: ProductForCard[]; speed?: SiteConfig["rail"]["speed"]; title?: string }) {
  const shown = products.slice(0, 8);
  const base = shown.length < 6 ? [...shown, ...shown] : shown;
  const seconds = Math.max(34, Math.round(base.length * RAIL_SECONDS_PER_CARD[speed] + 8));
  const box = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = box.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "120px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const group = (copy: number) => (
    <div className="nq-offer-group" aria-hidden={copy > 0 ? true : undefined}>
      {base.map((p, i) => (
        <div key={`${copy}-${p.id}-${i}`} className="nq-offer-item">
          <ProductCard product={p} index={copy === 0 ? i : 60 + i} compact />
        </div>
      ))}
    </div>
  );

  return (
    <div ref={box} className={`nq-offer-marquee ${visible ? "" : "is-off"}`} aria-label={`محصولات تخفیف‌دار؛ ${faNum(products.length)} کالا`}>
      <div className="nq-offer-viewport">
        <div className="nq-offer-track" style={{ ["--offer-duration" as string]: `${seconds}s` }}>
          {group(0)}
          {group(1)}
        </div>
      </div>
    </div>
  );
}
