"use client";

import Link from "next/link";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") ?? "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
      callbackUrl,
    });

    setLoading(false);

    if (!res || res.error) {
      setError("ایمیل یا رمز عبور اشتباه است.");
      return;
    }

    router.push(res.url || callbackUrl);
  };

  return (
    <main className="min-h-[80vh] flex items-center justify-center px-4 py-12" dir="rtl">
      <div className="w-full max-w-md rounded-3xl border bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-black text-gray-900">ورود به حساب کاربری</h1>
        <p className="text-sm text-gray-500 mt-2">برای ادامه، وارد حساب خودت شو.</p>

        <form className="mt-8 space-y-4" onSubmit={onSubmit}>
          <input
            type="email"
            placeholder="ایمیل"
            className="w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-blue-200"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="رمز عبور"
            className="w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-blue-200"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error ? <p className="text-sm text-red-600">{error}</p> : null}

          <button
            disabled={loading}
            className="w-full rounded-xl bg-blue-600 py-3 text-white font-bold hover:bg-blue-700 disabled:opacity-60"
          >
            {loading ? "در حال ورود..." : "ورود"}
          </button>
        </form>

        <p className="text-sm text-gray-600 mt-6">
          حساب نداری؟{" "}
          <Link href="/register" className="text-blue-600 font-bold">
            ثبت نام
          </Link>
        </p>
      </div>
    </main>
  );
}

