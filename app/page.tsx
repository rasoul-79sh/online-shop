import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import { db } from "@/lib/db"; 
import Link from "next/link";
import { Prisma } from "@prisma/client";

export default async function Home({
  searchParams,
}: {
  searchParams?: { q?: string };
}) {
  const q = (searchParams?.q ?? "").toString().trim();
  const tokens = q
    ? q.split(/\s+/g).map((t) => t.trim()).filter(Boolean).slice(0, 6)
    : [];

  const categories = await db.category.findMany({
    take: 8,
    orderBy: { name: "asc" },
  });

  const where: Prisma.ProductWhereInput | undefined = tokens.length
    ? {
        AND: tokens.map((t) => ({
          OR: [{ name: { contains: t } }, { description: { contains: t } }],
        })),
      }
    : undefined;

  const products = await db.product.findMany({
    where,
    include: {
      category: true,
      images: true,
    },
    orderBy: { createdAt: "desc" },
    take: 12,
  });

  type ProductWithRelations = Prisma.ProductGetPayload<{
    include: { category: true; images: true };
  }>;

  const productsWithRelations = products as unknown as ProductWithRelations[];

  return (
    <main className="min-h-screen bg-white pb-20">
      <Hero />
      



      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="mb-8 text-right">
          <h2 className="text-3xl font-bold text-gray-900">
            {q ? `نتایج جستجو برای: ${q}` : "جدیدترین محصولات"}
          </h2>
          <p className="text-gray-500 mt-2">
            {q ? "این محصولات با کلمه جستجو شده‌اند." : "محصولات برتر هفته را از دست ندهید"}
          </p>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {productsWithRelations.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                price={product.price}
                category={product.category?.name || "بدون دسته‌بندی"}
                image={product.images?.[0]?.url}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 border-2 border-dashed rounded-3xl">
            <p className="text-gray-400 text-lg">
              {q ? "هیچ محصولی با این جستجو پیدا نشد." : "هنوز محصولی در دیتابیس ثبت نشده است."}
            </p>
            {!q ? (
              <p className="text-sm text-blue-500 mt-2 underline">
                وارد Prisma Studio شو و محصول اضافه کن
              </p>
            ) : null}
          </div>
        )}
      </section>
    </main>
  );
}