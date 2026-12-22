import Link from "next/link";
import { STORE_PHONE_DISPLAY, STORE_PHONE_TEL } from "@/lib/format";

export default function NotFound() {
  return (
    <main className="dk-page">
      <div className="nq-wrap nq-main">
        <section className="panel nf">
          <div className="nf-reticle" aria-hidden="true"><span /><span /><i /></div>
          <p className="nf-code" dir="ltr">404</p>
          <h1>این نقطه روی نقشه پیدا نشد</h1>
          <p>صفحه‌ای که دنبالش هستید وجود ندارد یا جابه‌جا شده است. از مسیرهای زیر ادامه بدهید.</p>
          <div className="nf-btns">
            <Link href="/" className="pc-btn" style={{ width: "auto", paddingInline: 28 }}>صفحه اصلی</Link>
            <Link href="/#shop" className="pc-btn line" style={{ width: "auto", paddingInline: 28 }}>مشاهده محصولات</Link>
            <a href={STORE_PHONE_TEL} dir="ltr" className="pc-btn line" style={{ width: "auto", paddingInline: 28 }}>{STORE_PHONE_DISPLAY}</a>
          </div>
        </section>
      </div>
    </main>
  );
}
