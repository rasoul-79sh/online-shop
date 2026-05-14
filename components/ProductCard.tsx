"use client";

import Link from "next/link";
import { ShoppingCart, Star } from "lucide-react";

interface ProductProps {
  id: string;
  name: string;
  price: number;
  category: string;
  image?: string;
}

export default function ProductCard({ id, name, price, category, image }: ProductProps) {
  return (
    <Link
      href={`/product/${id}`}
      className="group block bg-white border rounded-2xl overflow-hidden hover:shadow-xl transition-all"
    >
      <div className="aspect-square bg-gray-50 border-b flex items-center justify-center overflow-hidden">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image}
            alt={name}
            className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform"
            loading="lazy"
          />
        ) : (
          <div className="text-center px-4">
            <div className="text-gray-400 font-bold">تصویر محصول</div>
            <div className="text-gray-300 text-sm line-clamp-2 mt-1">{name}</div>
          </div>
        )}
      </div>

      <div className="p-4" dir="rtl">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="text-xs font-bold text-blue-600 bg-blue-50 inline-flex px-2 py-1 rounded-full">
              {category}
            </div>
            <h3 className="mt-2 font-extrabold text-gray-900 line-clamp-2">{name}</h3>
          </div>

          <div className="flex items-center gap-1 text-amber-500 shrink-0">
            <Star size={16} fill="currentColor" />
            <span className="text-xs font-bold">4.6</span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <div className="text-gray-900 font-black">
            {price.toLocaleString()} <span className="text-gray-500 font-bold text-xs">تومان</span>
          </div>

          <button
            type="button"
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-3 py-2 rounded-xl font-bold text-sm hover:bg-blue-700 transition-colors"
            onClick={(e) => {
              // prevent navigating when user clicks button
              e.preventDefault();
            }}
          >
            <ShoppingCart size={18} />
            خرید
          </button>
        </div>
      </div>
    </Link>
  );
}