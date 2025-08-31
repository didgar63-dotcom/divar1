"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { sampleListings } from "@/lib/data";

export default function ListingDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = String(params?.id ?? "");

  const item = sampleListings.find(x => x.id === id);

  if (!item) {
    return (
      <div className="card p-8 text-center space-y-4">
        <p>آگهی مورد نظر یافت نشد.</p>
        <button onClick={() => router.back()} className="btn btn-primary">بازگشت</button>
      </div>
    );
  }

  const similar = sampleListings.filter(x => x.category === item.category && x.id !== item.id).slice(0, 6);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-8 space-y-4">
        <div className="card p-4">
          <img src={item.images?.[0] ?? "/placeholder.svg"} alt={item.title} className="w-full rounded-xl object-cover max-h-[480px]" />
        </div>
        <div className="card p-4 space-y-2">
          <h1 className="text-xl font-semibold">{item.title}</h1>
          <div className="text-slate-600 text-sm">
            <span>{new Date(item.postedAt).toLocaleDateString("fa-IR")}</span>
            <span className="mx-2">•</span>
            <span>{item.city}</span>
          </div>
          <div className="text-lg font-bold">{item.price.toLocaleString("fa-IR")} تومان</div>
          <p className="text-slate-700 leading-8">{item.description}</p>
        </div>
        <div className="card p-4">
          <h3 className="font-medium mb-3">مشخصات</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm">
            {Object.entries(item.attributes ?? {}).map(([k, v]) => (
              <div key={k} className="flex items-center justify-between border rounded-lg px-3 py-2">
                <span className="text-slate-500">{k}</span>
                <span className="font-medium">{String(v)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <aside className="lg:col-span-4 space-y-4">
        <div className="card p-4">
          <div className="text-sm text-slate-600">قیمت</div>
          <div className="text-2xl font-bold my-2">{item.price.toLocaleString("fa-IR")} تومان</div>
          <Link href="/post" className="btn btn-primary w-full mt-2">من هم آگهی می‌زنم</Link>
        </div>
        {similar.length > 0 && (
          <div className="card p-4 space-y-3">
            <h3 className="font-medium">آگهی‌های مشابه</h3>
            <div className="grid grid-cols-1 gap-3">
              {similar.map(s => (
                <Link key={s.id} href={`/listings/${s.id}`} className="flex gap-3 items-center">
                  <img src={s.images?.[0] ?? "/placeholder.svg"} alt={s.title} className="h-16 w-24 object-cover rounded-lg"/>
                  <div className="flex-1">
                    <div className="line-clamp-1">{s.title}</div>
                    <div className="text-xs text-slate-600">{s.city}</div>
                  </div>
                  <div className="text-sm font-semibold">{s.price.toLocaleString("fa-IR")}</div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
