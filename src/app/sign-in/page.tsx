"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "@/lib/auth-client";

export default function SignInPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    const res = await signIn.email({ email, password });

    if (res.error) {
      setError(res.error.message || "Gagal masuk. Silakan coba lagi.");
      setLoading(false);
    } else {
      router.push("/dashboard");
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-black text-white p-6">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold">Masuk ke Akun Anda</h1>
          <p className="text-sm text-neutral-400">Silakan login untuk melanjutkan.</p>
        </div>

        {error && (
          <div className="p-3 bg-red-500/10 text-red-400 border border-red-500 rounded-md text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm mb-1">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="alamat@email.com"
              required
              className="w-full rounded-md bg-neutral-900 border border-neutral-700 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-white"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm mb-1">
              Kata Sandi
            </label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="••••••••"
              required
              className="w-full rounded-md bg-neutral-900 border border-neutral-700 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <div className="text-right mt-1 text-sm">
              <a href="/forgot-password" className="text-blue-400 hover:underline">
                Lupa kata sandi?
              </a>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-white text-black font-medium rounded-md px-4 py-2 transition hover:bg-gray-200 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? "Masuk..." : "Masuk"}
          </button>
        </form>

        <div className="text-center text-sm text-neutral-400">
          Belum punya akun?{" "}
          <a href="/sign-up" className="text-blue-400 hover:underline">
            Daftar sekarang
          </a>
        </div>
      </div>
    </main>
  );
}
