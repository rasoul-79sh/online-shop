import { db } from "@/lib/db";
import { notFound } from "next/navigation";
import { ArrowRight, ShieldCheck, Truck } from "lucide-react";
import Link from "next/link";
import AddToCartButton from "@/components/AddToCartButton";

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  // ۱. گرفتن محصول از دیتابیس بر اساس آی‌دی که در آدرس هست
  const product = await db.product.findUnique({
    where: { id },
    include: { category: true }
  });

  // ۲. اگه محصولی پیدا نشد، صفحه ۴۰۴ رو نشون بده
  if (!product) {
    notFound();
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12" dir="rtl">
      {/* دکمه بازگشت */}
      <Link href="/" className="flex items-center text-sm text-gray-500 hover:text-blue-600 mb-8 w-fit">
        <ArrowRight size={16} className="ml-1" /> بازگشت به فروشگاه
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* بخش تصویر (فعلاً نمایشی) */}
        <div className="bg-gray-50 rounded-3xl aspect-square flex items-center justify-center border border-dashed border-gray-300">
           <div className="text-center">
             <span className="text-gray-400 text-xl font-bold block">تصویر محصول</span>
             <span className="text-gray-300 text-sm">{product.name}</span>
           </div>
        </div>

        {/* بخش اطلاعات محصول */}
        <div className="flex flex-col justify-center text-right">
          <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-bold w-fit">
            {product.category.name}
          </span>
          
          <h1 className="text-4xl font-extrabold text-gray-900 mt-4">{product.name}</h1>
          
          <div className="mt-8 p-6 bg-gray-50 rounded-2xl">
            <h3 className="text-gray-500 text-sm">قیمت نهایی:</h3>
            <p className="text-3xl font-black text-blue-600 mt-2">
              {product.price.toLocaleString()} <span className="text-lg font-normal">تومان</span>
            </p>
          </div>

          <div className="mt-8 space-y-4">
            <div className="flex items-center gap-3 text-sm text-gray-600">
              <Truck size={20} className="text-blue-500" />
              <span>ارسال سریع (۲ تا ۴ روز کاری)</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-600">
              <ShieldCheck size={20} className="text-green-500" />
              <span>ضمانت ۷ روز بازگشت کالا</span>
            </div>
          </div>

          {/* دکمه خرید */}
          <AddToCartButton product={product} />
        </div>
      </div>
    </div>
  );
}