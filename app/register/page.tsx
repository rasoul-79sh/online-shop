"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      setLoading(false);
      setError(data?.error ?? "ثبت نام انجام نشد.");
      return;
    }

    const login = await signIn("credentials", {
      email,
      password,
      redirect: false,
      callbackUrl: "/",
    });

    setLoading(false);

    if (!login || login.error) {
      router.push("/login");
      return;
    }

    router.push("/");
  };

  return (
    <main className="min-h-[80vh] flex items-center justify-center px-4 py-12" dir="rtl">
      <div className="w-full max-w-md rounded-3xl border bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-black text-gray-900">ساخت حساب کاربری</h1>
        <p className="text-sm text-gray-500 mt-2">با چند ثانیه ثبت نام کن.</p>

        <form className="mt-8 space-y-4" onSubmit={onSubmit}>
          <input
            type="text"
            placeholder="نام"
            className="w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-blue-200"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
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
            placeholder="رمز عبور (حداقل ۶ کاراکتر)"
            className="w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-blue-200"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={6}
            required
          />

          {error ? <p className="text-sm text-red-600">{error}</p> : null}

          <button
            disabled={loading}
            className="w-full rounded-xl bg-blue-600 py-3 text-white font-bold hover:bg-blue-700 disabled:opacity-60"
          >
            {loading ? "در حال ثبت..." : "ثبت نام"}
          </button>
        </form>

        <p className="text-sm text-gray-600 mt-6">
          حساب داری؟{" "}
          <Link href="/login" className="text-blue-600 font-bold">
            ورود
          </Link>
        </p>
      </div>
    </main>
  );
}

