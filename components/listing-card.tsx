"use client";

import Link from "next/link";
import { type Listing } from "@/lib/data";

export function ListingCard({ item }: { item: Listing }) {
  return (
    <Link href={`/listings/${item.id}`} className="card p-3 hover:shadow-md transition space-y-2">
      <img src={item.images?.[0] ?? "/placeholder.svg"} alt={item.title} className="w-full h-40 object-cover rounded-xl" />
      <div className="space-y-1">
        <div className="font-medium line-clamp-1">{item.title}</div>
        <div className="text-xs text-slate-600">{item.city}</div>
        <div className="font-semibold">{item.price.toLocaleString("fa-IR")} تومان</div>
      </div>
    </Link>
  );
}
