import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "الصفحة غير موجودة",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-24">
      <div className="max-w-xl text-center">
        <p className="font-display text-sm tracking-[0.35em] text-accent-ink">404</p>
        <h1 className="font-display mt-4 text-4xl text-primary sm:text-5xl">الصفحة غير موجودة</h1>
        <p className="mt-5 text-lg leading-8 text-muted">
          تعذر العثور على الصفحة التي طلبتها. يمكنكم العودة إلى الصفحة الرئيسية لـ{site.shortName}.
        </p>
        <Link href="/" className="btn btn-primary mt-8">
          <span>العودة إلى الرئيسية</span>
        </Link>
      </div>
    </main>
  );
}
