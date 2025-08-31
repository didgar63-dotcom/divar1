"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { categories, sampleListings, type Listing } from "@/lib/data";
import { useMemo, useState } from "react";
import { ListingCard } from "@/components/listing-card";

export default function HomePage() {
  const [q, setQ] = useState("");
  const top = useMemo(() => sampleListings.slice(0, 8), []);

  return (
    <div className="space-y-10">
      <section className="card p-6 md:p-10">
        <div className="flex flex-col gap-4">
          <h1 className="text-2xl md:text-3xl font-semibold">بازارچهٔ آگهی — نسخهٔ نمایشی</h1>
          <p className="text-slate-600">جستجو بین آگهی‌های نمونه و فیلتر بر اساس دسته‌بندی.</p>

          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="جستجو: موبایل، خودرو، خانه..."
                className="w-full pr-10"
              />
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
            </div>
            <Link href={{ pathname: "/listings", query: q ? { q } : {} }} className="btn btn-primary">
              جستجو
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {categories.map((c) => (
              <Link key={c.slug} href={{ pathname: "/listings", query: { category: c.slug } }} className="card p-4 hover:shadow-md transition">
                <div className="font-medium">{c.title}</div>
                <div className="text-xs text-slate-500 mt-1">{c.desc}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">آگهی‌های محبوب</h2>
          <Link href="/listings" className="text-sm hover:underline">مشاهده همه</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {top.map((item: Listing) => (
            <ListingCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
