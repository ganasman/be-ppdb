"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signUp, verifyEmail } from "@/lib/auth-client";
import { suggestEmailCorrection } from "@/lib/validate-email";

export default function SignUpPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<"form" | "verify">("form");
  const [email, setEmail] = useState("");
  const [emailSuggestion, setEmailSuggestion] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setEmailSuggestion(null);
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const emailValue = formData.get("email") as string;
    const password = formData.get("password") as string;

    // Cek saran koreksi email dulu
    const suggestion = suggestEmailCorrection(emailValue);
    if (suggestion && suggestion !== emailValue) {
      setEmailSuggestion(suggestion);
      setError(`Maksud Anda "${suggestion}"?`);
      setLoading(false);
      return;
    }

    // Validasi email via API
    console.log("🔍 Validating email:", emailValue);
    try {
      const response = await fetch('/api/validate-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailValue }),
      });
      
      const emailValidation = await response.json();
      
      if (!emailValidation.valid) {
        setError(emailValidation.reason || "Email tidak valid");
        setLoading(false);
        return;
      }
    } catch (err) {
      console.error('❌ Error validating email:', err);
      setError("Gagal memvalidasi email. Silakan coba lagi.");
      setLoading(false);
      return;
    }
    setEmail(emailValue);

    // Proceed dengan sign up
    const res = await signUp.email({ 
      name, 
      email: emailValue, 
      password,
    });

    if (res.error) {
      setError(res.error.message || "Terjadi kesalahan saat mendaftar.");
      setLoading(false);
    } else {
      // Pindah ke step verifikasi OTP
      setStep("verify");
      setLoading(false);
    }
  }

  async function handleVerifyOTP(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const otp = formData.get("otp") as string;

    const res = await verifyEmail({
      email,
      otp,
    });

    if (res.error) {
      setError(res.error.message || "Kode OTP tidak valid atau sudah kadaluarsa.");
      setLoading(false);
    } else {
      // Email berhasil diverifikasi, redirect ke dashboard
      router.push("/dashboard");
    }
  }

  async function handleResendOTP() {
    setLoading(true);
    setError(null);
    
    try {
      // Kirim ulang verifikasi email
      const res = await signUp.email({ 
        name: "",
        email, 
        password: "",
      });
      
      if (res.error) {
        setError("Gagal mengirim ulang kode. Coba lagi.");
      } else {
        alert("✅ Kode baru telah dikirim ke email Anda!");
      }
    } catch (err) {
      setError("Gagal mengirim ulang kode.");
    }
    
    setLoading(false);
  }

  // Step 2: Verifikasi OTP
  if (step === "verify") {
    return (
      <main className="min-h-screen flex items-center justify-center bg-black text-white p-6">
        <div className="w-full max-w-md space-y-6">
          <div className="text-center space-y-2">
            <div className="mx-auto w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-4">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold">Verifikasi Email</h1>
            <p className="text-sm text-neutral-400">
              Kode verifikasi telah dikirim ke
            </p>
            <p className="text-white font-medium">{email}</p>
            <p className="text-xs text-neutral-500">
              Periksa inbox atau folder spam Anda
            </p>
          </div>

          {error && (
            <div className="p-3 bg-red-500/10 text-red-400 border border-red-500 rounded-md text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleVerifyOTP} className="space-y-4">
            <div>
              <label htmlFor="otp" className="block text-sm mb-1">
                Kode OTP (6 digit)
              </label>
              <input
                id="otp"
                name="otp"
                type="text"
                placeholder="000000"
                required
                maxLength={6}
                pattern="[0-9]{6}"
                autoComplete="off"
                autoFocus
                className="w-full rounded-md bg-neutral-900 border border-neutral-700 px-3 py-3 text-center text-2xl tracking-widest focus:outline-none focus:ring-2 focus:ring-white"
              />
              <p className="text-xs text-neutral-500 mt-1 text-center">
                ⏱️ Kode berlaku selama 10 menit
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-white text-black font-medium rounded-md px-4 py-2.5 transition hover:bg-gray-200 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Memverifikasi..." : "Verifikasi Email"}
            </button>
          </form>

          <div className="text-center text-sm text-neutral-400">
            Tidak menerima kode?{" "}
            <button 
              onClick={handleResendOTP}
              disabled={loading}
              className="text-blue-400 hover:underline disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Kirim ulang
            </button>
          </div>
        </div>
      </main>
    );
  }

  // Step 1: Form Pendaftaran
  return (
    <main className="min-h-screen flex items-center justify-center bg-black text-white p-6">
      <div className="w-full max-w-md space-y-6">
        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-bold">Buat Akun Baru</h1>
          <p className="text-sm text-neutral-400">
            Silakan isi formulir di bawah ini untuk mendaftar
          </p>
        </div>

        {error && (
          <div className={`p-3 border rounded-md text-sm ${
            emailSuggestion 
              ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500' 
              : 'bg-red-500/10 text-red-400 border-red-500'
          }`}>
            {error}
            {emailSuggestion && (
              <button
                onClick={() => {
                  const emailInput = document.getElementById('email') as HTMLInputElement;
                  if (emailInput) {
                    emailInput.value = emailSuggestion;
                    setEmailSuggestion(null);
                    setError(null);
                  }
                }}
                className="block mt-2 text-xs underline hover:no-underline"
              >
                Gunakan email yang disarankan
              </button>
            )}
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
            <p className="text-xs text-neutral-500 mt-1">
              ✉️ Gunakan email aktif untuk verifikasi
            </p>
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
            <p className="text-xs text-neutral-500 mt-1">
              🔒 Gunakan kombinasi huruf, angka, dan simbol
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-white text-black font-medium rounded-md px-4 py-2.5 transition hover:bg-gray-200 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? "Memvalidasi..." : "Buat Akun"}
          </button>
        </form>

        <div className="text-center text-sm text-neutral-400">
          Sudah punya akun?{" "}
          <a href="/sign-in" className="text-blue-400 hover:underline">
            Masuk
          </a>
        </div>
      </div>
    </main>
  );
}