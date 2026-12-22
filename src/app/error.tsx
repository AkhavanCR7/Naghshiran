"use client";

import { STORE_PHONE_DISPLAY, STORE_PHONE_TEL } from "@/lib/format";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="dk-page">
      <div className="nq-wrap nq-main">
        <section className="panel nf">
          <div className="nf-reticle" aria-hidden="true"><span /><span /><i /></div>
          <h1>مشکلی پیش آمد</h1>
          <p>بارگذاری این صفحه با خطا روبه‌رو شد. چند لحظه بعد دوباره تلاش کنید؛ اگر ادامه داشت با ما تماس بگیرید.</p>
          <div className="nf-btns">
            <button type="button" className="pc-btn" style={{ width: "auto", paddingInline: 28 }} onClick={() => reset()}>تلاش دوباره</button>
            <a href={STORE_PHONE_TEL} dir="ltr" className="pc-btn line" style={{ width: "auto", paddingInline: 28 }}>{STORE_PHONE_DISPLAY}</a>
          </div>
        </section>
      </div>
    </main>
  );
}
