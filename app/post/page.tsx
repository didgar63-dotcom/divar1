"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { categories, cities } from "@/lib/data";

export default function PostPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [price, setPrice] = useState("");
  const [city, setCity] = useState<string>(cities[0]);
  const [category, setCategory] = useState<string>(categories[0]?.slug ?? "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      id: "local-" + Date.now(),
      title,
      description: desc,
      price: Number(price || 0),
      city,
      category,
      postedAt: new Date().toISOString(),
      images: ["/placeholder.svg"],
      attributes: { وضعیت: "نو" }
    };
    if (typeof window !== "undefined") {
      const key = "bazaarx_local_listings";
      const prev = JSON.parse(localStorage.getItem(key) || "[]");
      prev.unshift(payload);
      localStorage.setItem(key, JSON.stringify(prev));
      alert("آگهی به‌صورت محلی (LocalStorage) ذخیره شد — صرفاً نمایشی.");
      router.push("/listings");
    }
  };

  return (
    <div className="max-w-2xl mx-auto card p-6 space-y-4">
      <h1 className="text-xl font-semibold">ثبت آگهی (نسخه نمایشی)</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label>عنوان آگهی</label>
          <input className="w-full" value={title} onChange={(e)=>setTitle(e.target.value)} required />
        </div>
        <div>
          <label>توضیحات</label>
          <textarea className="w-full min-h-[120px]" value={desc} onChange={(e)=>setDesc(e.target.value)} required />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label>قیمت (تومان)</label>
            <input className="w-full" value={price} onChange={(e)=>setPrice(e.target.value)} required />
          </div>
          <div>
            <label>شهر</label>
            <select className="w-full" value={city} onChange={(e)=>setCity(e.target.value)}>
              {cities.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label>دسته‌بندی</label>
          <select className="w-full" value={category} onChange={(e)=>setCategory(e.target.value)}>
            {categories.map(c => <option key={c.slug} value={c.slug}>{c.title}</option>)}
          </select>
        </div>
        <button type="submit" className="btn btn-primary">ثبت</button>
      </form>
      <p className="text-xs text-slate-500">این صفحه صرفاً برای نمایش جریان ثبت آگهی است و داده‌ها در مرورگر ذخیره می‌شوند.</p>
    </div>
  );
}
