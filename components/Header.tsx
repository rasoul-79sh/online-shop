"use client";

import Link from "next/link";
import { ShoppingBag, Search, ShoppingCart, Sparkles } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Header() {
  const itemsCount = useCart((s) => s.items.length);
  const { data: session, status } = useSession();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<
    Array<{
      id: string;
      name: string;
      price: number;
      category: string;
      image: string;
      matchCount: number;
    }>
  >([]);
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const [suggestionsLoading, setSuggestionsLoading] = useState(false);

  const submitSearch = () => {
    const q = query.trim();
    router.push(q ? `/?q=${encodeURIComponent(q)}` : "/");
  };

  useEffect(() => {
    const q = query.trim();
    if (q.length < 2) {
      setSuggestions([]);
      setSuggestionsOpen(false);
      return;
    }

    const controller = new AbortController();
    setSuggestionsLoading(true);

    const t = window.setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`, {
          signal: controller.signal,
        });
        if (!res.ok) return;
        const data = await res.json();
        setSuggestions(data?.products ?? []);
        setSuggestionsOpen(true);
      } catch {
        // ignore aborts/errors while typing
      } finally {
        setSuggestionsLoading(false);
      }
    }, 250);

    return () => {
      controller.abort();
      window.clearTimeout(t);
    };
  }, [query]);

  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4" dir="rtl">
          {/* Right: brand */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-200">
              <ShoppingBag size={20} />
            </span>
            <div className="leading-tight">
              <div className="font-extrabold text-gray-900 text-lg flex items-center gap-1">
                فروشگاه من
                <span className="text-blue-600">
                  <Sparkles size={16} />
                </span>
              </div>
              <div className="text-xs text-gray-500">Modern Shop</div>
            </div>
          </Link>

          {/* Center: nav + search */}
          <div className="hidden md:flex items-center gap-3 flex-1 justify-center">
            <nav className="flex items-center gap-2 text-sm font-bold text-gray-600">
              <Link href="/" className="px-3 py-2 rounded-xl hover:bg-gray-50 hover:text-gray-900">
                محصولات
              </Link>
              <Link
                href="/"
                className="px-3 py-2 rounded-xl hover:bg-gray-50 hover:text-gray-900"
              >
                دسته‌بندی‌ها
              </Link>
              <Link
                href="/"
                className="px-3 py-2 rounded-xl hover:bg-gray-50 hover:text-gray-900"
              >
                درباره ما
              </Link>
            </nav>

            <form
              className="relative w-[340px] max-w-full"
              onSubmit={(e) => {
                e.preventDefault();
                submitSearch();
              }}
            >
              <Search
                size={18}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="جستجو محصول..."
                className="w-full pr-10 pl-3 py-2.5 rounded-2xl border bg-white focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-300"
                onFocus={() => setSuggestionsOpen(true)}
                onBlur={() => {
                  // Allow click on suggestions before closing
                  window.setTimeout(() => setSuggestionsOpen(false), 150);
                }}
              />

              {suggestionsOpen ? (
                <div className="absolute left-0 right-0 mt-2 bg-white border rounded-2xl shadow-lg overflow-hidden z-50">
                  {suggestionsLoading ? (
                    <div className="px-4 py-3 text-sm text-gray-500">در حال جستجو...</div>
                  ) : suggestions.length ? (
                    <div className="max-h-[320px] overflow-auto">
                      {suggestions.map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          className="w-full text-right px-4 py-3 hover:bg-gray-50 transition border-b last:border-b-0"
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => {
                            setSuggestionsOpen(false);
                            router.push(`/product/${p.id}`);
                          }}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div className="min-w-0">
                              <div className="text-sm font-bold text-gray-900 truncate">
                                {p.name}
                              </div>
                              <div className="text-xs text-gray-500 truncate">
                                {p.category} • {p.matchCount} کلمه
                              </div>
                            </div>
                            <div className="shrink-0 text-sm font-black text-blue-600">
                              {p.price.toLocaleString()}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="px-4 py-3 text-sm text-gray-500">
                      نتیجه‌ای پیدا نشد.
                    </div>
                  )}

                  <div className="px-4 py-2 border-t bg-white">
                    <button
                      type="button"
                      className="w-full text-center text-sm font-bold text-blue-600 hover:text-blue-700"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => submitSearch()}
                    >
                      نمایش همه نتایج در صفحه اصلی
                    </button>
                  </div>
                </div>
              ) : null}
            </form>
          </div>

          {/* Left: auth + cart */}
          <div className="flex items-center gap-2">
            {status === "authenticated" ? (
              <button
                type="button"
                onClick={() => signOut({ callbackUrl: "/" })}
                className="hidden sm:inline-flex items-center rounded-2xl border px-4 py-2.5 font-bold text-gray-700 hover:bg-gray-50 transition-colors"
              >
                خروج ({session.user?.name ?? "کاربر"})
              </button>
            ) : (
              <Link
                href="/login"
                className="hidden sm:inline-flex items-center rounded-2xl border px-4 py-2.5 font-bold text-gray-700 hover:bg-gray-50 transition-colors"
              >
                ورود / ثبت نام
              </Link>
            )}

            <Link
              href="/cart"
              className="relative inline-flex items-center justify-center h-11 w-11 rounded-2xl border hover:bg-gray-50 transition-colors"
              aria-label="سبد خرید"
              title="سبد خرید"
            >
              <ShoppingCart size={20} className="text-gray-800" />

              {itemsCount > 0 ? (
                <span className="absolute -top-2 -left-2 min-w-[22px] h-[22px] px-1 rounded-full bg-blue-600 text-white text-xs font-black flex items-center justify-center shadow-lg shadow-blue-200">
                  {itemsCount > 99 ? "99+" : itemsCount}
                </span>
              ) : null}
            </Link>

            <Link
              href="/cart"
              className="hidden sm:inline-flex items-center gap-2 rounded-2xl bg-blue-600 text-white px-4 py-2.5 font-extrabold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
            >
              <ShoppingCart size={18} />
              سبد خرید
            </Link>
          </div>
        </div>

        {/* Mobile search */}
        <div className="mt-3 md:hidden" dir="rtl">
          <form
            className="relative"
            onSubmit={(e) => {
              e.preventDefault();
              submitSearch();
            }}
          >
            <Search
              size={18}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="جستجو محصول..."
              className="w-full pr-10 pl-3 py-2.5 rounded-2xl border bg-white focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-300"
              onFocus={() => setSuggestionsOpen(true)}
              onBlur={() => {
                window.setTimeout(() => setSuggestionsOpen(false), 150);
              }}
            />

            {suggestionsOpen ? (
              <div className="absolute left-0 right-0 mt-2 bg-white border rounded-2xl shadow-lg overflow-hidden z-50">
                {suggestionsLoading ? (
                  <div className="px-4 py-3 text-sm text-gray-500">در حال جستجو...</div>
                ) : suggestions.length ? (
                  <div className="max-h-[320px] overflow-auto">
                    {suggestions.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        className="w-full text-right px-4 py-3 hover:bg-gray-50 transition border-b last:border-b-0"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => {
                          setSuggestionsOpen(false);
                          router.push(`/product/${p.id}`);
                        }}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="min-w-0">
                            <div className="text-sm font-bold text-gray-900 truncate">
                              {p.name}
                            </div>
                            <div className="text-xs text-gray-500 truncate">
                              {p.category} • {p.matchCount} کلمه
                            </div>
                          </div>
                          <div className="shrink-0 text-sm font-black text-blue-600">
                            {p.price.toLocaleString()}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="px-4 py-3 text-sm text-gray-500">
                    نتیجه‌ای پیدا نشد.
                  </div>
                )}

                <div className="px-4 py-2 border-t bg-white">
                  <button
                    type="button"
                    className="w-full text-center text-sm font-bold text-blue-600 hover:text-blue-700"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => submitSearch()}
                  >
                    نمایش همه نتایج در صفحه اصلی
                  </button>
                </div>
              </div>
            ) : null}
          </form>
        </div>
      </div>
    </header>
  );
}

