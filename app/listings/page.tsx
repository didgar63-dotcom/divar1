"use client";

import { useMemo, useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { sampleListings, categories, cities, type Listing } from "@/lib/data";
import { ListingCard } from "@/components/listing-card";

export default function ListingsPage() {
  const params = useSearchParams();
  const router = useRouter();

  const [q, setQ] = useState(params.get("q") ?? "");
  const [category, setCategory] = useState(params.get("category") ?? "");
  const [city, setCity] = useState(params.get("city") ?? "");
  const [minPrice, setMinPrice] = useState(params.get("min") ?? "");
  const [maxPrice, setMaxPrice] = useState(params.get("max") ?? "");
  const [sort, setSort] = useState(params.get("sort") ?? "latest");

  useEffect(() => {
    const p = new URLSearchParams();
    if (q) p.set("q", q);
    if (category) p.set("category", category);
    if (city) p.set("city", city);
    if (minPrice) p.set("min", minPrice);
    if (maxPrice) p.set("max", maxPrice);
    if (sort) p.set("sort", sort);
    router.replace(`/listings?${p.toString()}`);
  }, [q, category, city, minPrice, maxPrice, sort]); // eslint-disable-line

  const filtered = useMemo(() => {
    let items = [...sampleListings];
    if (q) {
      const ql = q.trim().toLowerCase();
      items = items.filter(x => (x.title + " " + x.description).toLowerCase().includes(ql));
    }
    if (category) items = items.filter(x => x.category === category);
    if (city) items = items.filter(x => x.city === city);
    if (minPrice) items = items.filter(x => x.price >= Number(minPrice));
    if (maxPrice) items = items.filter(x => x.price <= Number(maxPrice));
    if (sort === "cheap") items.sort((a,b) => a.price - b.price);
    if (sort === "expensive") items.sort((a,b) => b.price - a.price);
    if (sort === "latest") items.sort((a,b) => new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime());
    return items;
  }, [q, category, city, minPrice, maxPrice, sort]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
      <aside className="md:col-span-3 space-y-4">
        <div className="card p-4 space-y-3">
          <div>
            <label>جستجو</label>
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="مثال: آیفون ۱۳" className="w-full"/>
          </div>
          <div>
            <label>دسته‌بندی</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full">
              <option value="">همه</option>
              {categories.map(c => <option key={c.slug} value={c.slug}>{c.title}</option>)}
            </select>
          </div>
          <div>
            <label>شهر</label>
            <select value={city} onChange={(e) => setCity(e.target.value)} className="w-full">
              <option value="">همه</option>
              {cities.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label>حداقل قیمت (تومان)</label>
              <input value={minPrice} onChange={(e)=>setMinPrice(e.target.value)} placeholder="۰"/>
            </div>
            <div>
              <label>حداکثر قیمت (تومان)</label>
              <input value={maxPrice} onChange={(e)=>setMaxPrice(e.target.value)} placeholder="مثال ۵۰۰۰۰۰۰۰"/>
            </div>
          </div>
          <div>
            <label>مرتب‌سازی</label>
            <select value={sort} onChange={(e)=>setSort(e.target.value)} className="w-full">
              <option value="latest">جدیدترین</option>
              <option value="cheap">ارزان‌ترین</option>
              <option value="expensive">گران‌ترین</option>
            </select>
          </div>
        </div>
        <div className="text-xs text-slate-500">
          نتایج: <span className="badge border-slate-300">{filtered.length.toLocaleString("fa-IR")}</span> آگهی
        </div>
      </aside>

      <section className="md:col-span-9">
        {filtered.length === 0 ? (
          <div className="card p-8 text-center text-slate-600">هیچ آگهی مطابق فیلترها پیدا نشد.</div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((item: Listing) => <ListingCard key={item.id} item={item}/>)}
          </div>
        )}
      </section>
    </div>
  );
}
