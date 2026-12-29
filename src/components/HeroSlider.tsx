"use client";

import { useRef, useState } from "react";
import { BUILTIN_SLIDES, type SlideCfg } from "@/lib/site-config";

const A = "/images/nq/";
type Resolved = { id: string; d: string; m: string; alt: string; href: string };

function resolve(slides: SlideCfg[]): Resolved[] {
  return slides
    .filter((slide) => slide.enabled && (["n1", "n2", "n3", "n4"].includes(slide.id)))
    .map((slide) => {
      const builtin = BUILTIN_SLIDES[slide.id];
      return builtin ? { id: slide.id, d: builtin.d, m: builtin.m, alt: builtin.alt, href: slide.href } : null;
    })
    .filter((slide): slide is Resolved => Boolean(slide))
    .slice(0, 4);
}

const src = (value: string) => (value.startsWith("/") ? value : `${A}${value}.webp`);

/** Original photographic store banners with full image visibility and manual controls. */
export default function HeroSlider({ slides }: { slides: SlideCfg[] }) {
  const list = resolve(slides);
  const [index, setIndex] = useState(0);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const suppressClick = useRef(false);
  if (!list.length) return null;
  const active = list[Math.min(index, list.length - 1)];

  return (
    <section
      className="bn"
      aria-roledescription="carousel"
      aria-label="بنرهای نقشیران"
      onPointerDown={(event) => {
        if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0) || (event.target as HTMLElement).closest("button")) return;
        pointerStart.current = { x: event.clientX, y: event.clientY };
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerUp={(event) => {
        const start = pointerStart.current;
        pointerStart.current = null;
        if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
        if (!start || Math.abs(event.clientX - start.x) < 40 || Math.abs(event.clientY - start.y) > 90) return;
        suppressClick.current = true;
        setIndex((value) => (value + (event.clientX < start.x ? 1 : list.length - 1)) % list.length);
      }}
      onPointerCancel={(event) => {
        pointerStart.current = null;
        if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
      }}
      onClickCapture={(event) => { if (suppressClick.current) { event.preventDefault(); event.stopPropagation(); suppressClick.current = false; } }}
    >
      <a href={active.href} className="bn-slide" aria-label={active.alt}>
        <picture>
          <source media="(min-width: 768px)" srcSet={src(active.d)} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src(active.m)}
            alt={active.alt}
            draggable={false}
            width={1400}
            height={730}
            fetchPriority={index === 0 ? "high" : "auto"}
          />
        </picture>
      </a>
      {list.length > 1 && (
        <>
          <button type="button" className="bn-arrow bn-prev" onClick={() => setIndex((value) => (value + 1) % list.length)} aria-label="بنر بعدی">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
          </button>
          <button type="button" className="bn-arrow bn-next" onClick={() => setIndex((value) => (value + list.length - 1) % list.length)} aria-label="بنر قبلی">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6" /></svg>
          </button>
          <div className="bn-dots">
            {list.map((slide, i) => <button key={slide.id} type="button" aria-label={`بنر ${i + 1}`} aria-current={i === index ? "true" : undefined} onClick={() => setIndex(i)} className={`bn-dot ${i === index ? "is-on" : ""}`} />)}
          </div>
        </>
      )}
    </section>
  );
}
