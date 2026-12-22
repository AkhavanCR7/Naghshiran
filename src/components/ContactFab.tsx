"use client";

import { useEffect, useRef, useState } from "react";
import { STORE_PHONE_DISPLAY, STORE_PHONE_TEL } from "@/lib/format";

/** Floating "contact us" button: phone always, WhatsApp / Telegram when the manager has configured them. */
export default function ContactFab({ whatsapp = "", telegram = "" }: { whatsapp?: string; telegram?: string }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => { if (box.current && !box.current.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", away); document.removeEventListener("keydown", esc); };
  }, [open]);

  return (
    <div ref={box} className="cfab">
      {open && (
        <div className="cfab-menu" role="menu">
          <a role="menuitem" href={STORE_PHONE_TEL} className="c-call"><span>تماس تلفنی</span><small dir="ltr">{STORE_PHONE_DISPLAY}</small></a>
          {whatsapp && <a role="menuitem" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" className="c-wa"><span>واتساپ</span><small>گفتگوی آنلاین</small></a>}
          {telegram && <a role="menuitem" href={`https://t.me/${telegram}`} target="_blank" rel="noopener noreferrer" className="c-tg"><span>تلگرام</span><small dir="ltr">@{telegram}</small></a>}
        </div>
      )}
      <button type="button" className="cfab-btn" aria-expanded={open} aria-label="تماس با نقشیران" onClick={() => setOpen((v) => !v)}>
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8.1 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />}
        </svg>
      </button>
    </div>
  );
}
