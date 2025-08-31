import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "بازار ایکس | بازارچه آگهی‌ها",
  description: "نمونهٔ نمایشی بازارچه آگهی با فیلتر و جستجو (بدون بک‌اند).",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <header className="border-b bg-white">
          <div className="container-x flex items-center justify-between py-4 gap-4">
            <Link href="/" className="flex items-center gap-2">
              <img src="/logo.svg" alt="بازار ایکس" className="h-8 w-auto" />
              <span className="sr-only">بازار ایکس</span>
            </Link>
            <nav className="flex items-center gap-3 text-sm">
              <Link href="/listings" className="hover:underline">آگهی‌ها</Link>
              <Link href="/post" className="btn btn-primary">ثبت آگهی</Link>
            </nav>
          </div>
        </header>
        <main className="container-x py-6">{children}</main>
        <footer className="mt-16 border-t bg-white">
          <div className="container-x py-8 text-xs text-slate-600 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <p>© {new Date().getFullYear()} بازار ایکس — نسخه نمایشی بدون وابستگی سرور</p>
            <p>تمامی داده‌ها نمونه هستند و به هیچ برند یا وب‌سایت خاصی وابسته نیستند.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
