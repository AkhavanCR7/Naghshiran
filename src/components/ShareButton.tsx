"use client";

import { useCart } from "@/lib/cart-context";

/** Share the product link (native share sheet on phones, copy to clipboard elsewhere). */
export default function ShareButton({ title }: { title: string }) {
  const { showToast } = useCart();
  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) { await navigator.share({ title, url }); return; }
      await navigator.clipboard.writeText(url);
      showToast("لینک کالا کپی شد");
    } catch {
      /* the visitor closed the share sheet */
    }
  };
  return (
    <button type="button" className="fav with-label" onClick={share} aria-label="اشتراک‌گذاری کالا">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" /></svg>
      <span>اشتراک‌گذاری</span>
    </button>
  );
}
