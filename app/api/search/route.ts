import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { Prisma } from "@prisma/client";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const q = (url.searchParams.get("q") ?? "").trim();

  const tokens = q
    .split(/\s+/g)
    .map((t) => t.trim())
    .filter(Boolean)
    .slice(0, 6);

  if (!tokens.length) {
    return NextResponse.json({ products: [] });
  }

  // Candidate products: match ANY token in name/description.
  // Relevance sorting is done in JS via matchCount (how many tokens appear).
  const where: Prisma.ProductWhereInput = {
    OR: [
      ...tokens.map((t) => ({ name: { contains: t } })),
      ...tokens.map((t) => ({ description: { contains: t } })),
    ],
  };

  type ProductWithRelations = Prisma.ProductGetPayload<{
    include: { category: true; images: true };
  }>;

  const candidates: ProductWithRelations[] = await db.product.findMany({
    where,
    include: {
      category: true,
      images: true,
    },
    take: 25,
    orderBy: { createdAt: "desc" },
  });

  const lcTokens = tokens.map((t) => t.toLowerCase());

  const scored = candidates
    .map((p) => {
      const nameLc = p.name.toLowerCase();
      const descLc = p.description.toLowerCase();
      const matchCount = lcTokens.reduce(
        (acc, t) => acc + (nameLc.includes(t) || descLc.includes(t) ? 1 : 0),
        0,
      );
      return { product: p, matchCount };
    })
    .filter((x) => x.matchCount > 0)
    .sort((a, b) => b.matchCount - a.matchCount || b.product.createdAt.getTime() - a.product.createdAt.getTime())
    .slice(0, 8)
    .map((x) => ({
      id: x.product.id,
      name: x.product.name,
      price: x.product.price,
      category: x.product.category?.name ?? "بدون دسته‌بندی",
      image: x.product.images?.[0]?.url ?? "",
      matchCount: x.matchCount,
    }));

  return NextResponse.json({ products: scored });
}

