// Seed 5 random products into SQLite via Prisma (Prisma v7 needs adapter).
/* eslint-disable @typescript-eslint/no-require-imports */
require("dotenv").config();

const { PrismaClient } = require("@prisma/client");
const { PrismaBetterSqlite3 } = require("@prisma/adapter-better-sqlite3");

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

async function main() {
  const datasourceUrl = process.env.DATABASE_URL;
  if (!datasourceUrl) {
    throw new Error('DATABASE_URL is missing in my-modern-shop/.env');
  }

  const sqliteFile = datasourceUrl.startsWith("file:")
    ? datasourceUrl.slice("file:".length)
    : datasourceUrl;

  const adapter = new PrismaBetterSqlite3({ url: sqliteFile });
  const prisma = new PrismaClient({ adapter });

  const categoryNames = ["کفش", "لباس", "اکسسوری", "دیجیتال"];
  const categories = {};

  for (const name of categoryNames) {
    const existing = await prisma.category.findFirst({ where: { name } });
    categories[name] = existing ?? (await prisma.category.create({ data: { name } }));
  }

  const adjectives = ["مدرن", "شیک", "اقتصادی", "پریمیوم", "اسپرت", "لاکچری"];
  const items = ["کفش", "تی‌شرت", "کاپشن", "کیف", "ساعت", "هدفون", "عینک"];
  const colors = ["مشکی", "سفید", "آبی", "قرمز", "سبز", "طوسی"];

  const imagePool = [
    "https://picsum.photos/seed/1/800/800",
    "https://picsum.photos/seed/2/800/800",
    "https://picsum.photos/seed/3/800/800",
    "https://picsum.photos/seed/4/800/800",
    "https://picsum.photos/seed/5/800/800",
    "https://picsum.photos/seed/6/800/800",
    "https://picsum.photos/seed/7/800/800",
    "https://picsum.photos/seed/8/800/800",
  ];

  const productsToCreate = Array.from({ length: 5 }).map(() => {
    const categoryName = pick(categoryNames);
    const name = `${pick(adjectives)} ${pick(items)} ${pick(colors)}`;
    const description =
      "محصول تستی برای شروع فروشگاه. بعداً می‌تونی عکس و توضیحات واقعی جایگزین کنی.";

    const price = randInt(199_000, 3_990_000); // تومان (نمونه)
    const stock = randInt(0, 50);
    const imageCount = randInt(1, 3);
    const images = Array.from({ length: imageCount }).map(() => ({
      url: pick(imagePool),
    }));

    return { categoryName, name, description, price, stock, images };
  });

  const created = [];
  for (const p of productsToCreate) {
    const product = await prisma.product.create({
      data: {
        name: p.name,
        description: p.description,
        price: p.price,
        stock: p.stock,
        category: { connect: { id: categories[p.categoryName].id } },
        images: { create: p.images },
      },
      include: { category: true, images: true },
    });
    created.push(product);
  }

  await prisma.$disconnect();

  console.log(`Seeded ${created.length} products:`);
  for (const p of created) {
    console.log(`- ${p.name} | ${p.price} | ${p.category.name} | images: ${p.images.length}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

