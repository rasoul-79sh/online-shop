"use client";

import { useCart } from "@/hooks/useCart";
import { Trash2, ShoppingBag } from "lucide-react";
import Link from "next/link";

export default function CartPage() {
  const cart = useCart();

  // محاسبه قیمت کل
  const totalPrice = cart.items.reduce((total, item) => total + item.price, 0);

  if (cart.items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center" dir="rtl">
        <div className="flex justify-center mb-6">
          <ShoppingBag size={80} className="text-gray-200" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900">سبد خرید شما خالی است!</h1>
        <p className="text-gray-500 mt-2">هنوز هیچ محصولی به سبد خریدت اضافه نکردی.</p>
        <Link href="/" className="mt-8 inline-block bg-blue-600 text-white px-8 py-3 rounded-xl font-bold">
          شروع خرید
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12" dir="rtl">
      <h1 className="text-3xl font-black text-gray-900 mb-10 text-right">سبد خرید شما</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* لیست محصولات */}
        <div className="lg:col-span-2 space-y-6">
          {cart.items.map((item) => (
            <div key={item.id} className="flex items-center justify-between border-b pb-6">
              <div className="flex items-center gap-6">
                <div className="w-24 h-24 bg-gray-50 rounded-2xl flex items-center justify-center border text-xs text-gray-400">
                  تصویر
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{item.name}</h3>
                  <p className="text-blue-600 font-medium mt-1">{item.price.toLocaleString()} تومان</p>
                </div>
              </div>
              <button
                onClick={() => cart.removeItem(item.id)}
                className="p-2 text-red-500 hover:bg-red-50 rounded-full transition"
              >
                <Trash2 size={20} />
              </button>
            </div>
          ))}
        </div>

        {/* خلاصه سفارش (فاکتور) */}
        <div className="bg-gray-50 p-8 rounded-3xl h-fit">
          <h2 className="text-xl font-bold mb-6">خلاصه سفارش</h2>

          <div className="space-y-4">
            <div className="flex justify-between text-gray-600">
              <span>قیمت محصولات:</span>
              <span>{totalPrice.toLocaleString()} تومان</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>هزینه ارسال:</span>
              <span className="text-green-600">رایگان</span>
            </div>
            <div className="border-t pt-4 flex justify-between text-xl font-black text-gray-900">
              <span>مبلغ قابل پرداخت:</span>
              <span>{totalPrice.toLocaleString()} تومان</span>
            </div>
          </div>

          <button className="w-full bg-black text-white py-4 rounded-2xl font-bold mt-8 hover:bg-gray-800 transition">
            تکمیل فرآیند خرید
          </button>
        </div>
      </div>
    </div>
  );
}

