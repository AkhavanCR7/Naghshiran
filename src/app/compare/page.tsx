import type { Metadata } from "next";
import Link from "next/link";
import CompareView from "@/components/CompareView";

export const metadata: Metadata = { title: "مقایسه‌ی کالاها | نقشیران", robots: { index: false, follow: true } };

export default function ComparePage() {
  return (
    <main className="dk-page">
      <div className="nq-wrap nq-main">
        <nav aria-label="مسیر" className="crumbs"><Link href="/">فروشگاه</Link><span>›</span><span className="cur">مقایسه‌ی کالاها</span></nav>
        <CompareView />
      </div>
    </main>
  );
}
