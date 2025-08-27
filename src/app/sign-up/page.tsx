"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signUp } from "@/lib/auth-client";

export default function SignUpPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    const res = await signUp.email({ name, email, password });

    if (res.error) {
      setError(res.error.message || "Terjadi kesalahan saat mendaftar.");
      setLoading(false);
    } else {
      router.push("/dashboard");
    }
  }

  return (
    <main className="max-w-md mx-auto p-6 space-y-6 text-white">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-bold">Buat Akun Baru</h1>
        <p className="text-sm text-neutral-400">Silakan isi formulir di bawah ini.</p>
      </div>

      {error && (
        <div className="p-3 bg-red-500/10 text-red-400 border border-red-500 rounded-md text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm mb-1">
            Nama Lengkap
          </label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Nama Lengkap"
            required
            className="w-full rounded-md bg-neutral-900 border border-neutral-700 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-white"
          />
        </div>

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
            placeholder="Minimal 8 karakter"
            required
            minLength={8}
            className="w-full rounded-md bg-neutral-900 border border-neutral-700 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-white"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-white text-black font-medium rounded-md px-4 py-2 transition hover:bg-gray-200 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? "Mendaftarkan..." : "Buat Akun"}
        </button>
      </form>
    </main>
  );
}
