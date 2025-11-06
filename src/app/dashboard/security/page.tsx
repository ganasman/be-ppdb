"use client";

import { useState, useEffect } from "react";
import { twoFactor, useSession } from "@/lib/auth-client";

export default function SecuritySettingsPage() {
  const { data: session } = useSession();
  const [step, setStep] = useState<"initial" | "setup" | "verify">("initial");
  const [qrCode, setQrCode] = useState("");
  const [secret, setSecret] = useState("");
  const [backupCodes, setBackupCodes] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [is2FAEnabled, setIs2FAEnabled] = useState(false);

  useEffect(() => {
    // Check if user already has 2FA enabled
    if (session?.user?.twoFactorEnabled) {
      setIs2FAEnabled(true);
    }
  }, [session]);

  async function handleEnable2FA() {
    setLoading(true);
    setError(null);

    try {
      // FIX: Tambahkan password sebagai argument yang required
      const password = prompt("Masukkan password Anda untuk mengaktifkan 2FA:");
      
      if (!password) {
        setError("Password diperlukan untuk mengaktifkan 2FA");
        setLoading(false);
        return;
      }

      const res = await twoFactor.enable({
        password: password,
      });

      if (res.error) {
        setError(res.error.message || "Gagal mengaktifkan 2FA");
        setLoading(false);
        return;
      }

      // Set data untuk setup
      // Response dari better-auth menggunakan totpURI, bukan qrCode dan secret
      const totpURI = res.data?.totpURI || "";
      
      // Generate QR Code dari totpURI
      setQrCode(`https://api.qrserver.com/v1/create-qr-code/?size=256x256&data=${encodeURIComponent(totpURI)}`);
      
      // Extract secret dari totpURI (format: otpauth://totp/...?secret=XXX)
      const secretMatch = totpURI.match(/secret=([^&]+)/);
      setSecret(secretMatch ? secretMatch[1] : "");
      
      setBackupCodes(res.data?.backupCodes || []);
      setStep("setup");
      setLoading(false);
    } catch (err) {
      setError("Terjadi kesalahan. Silakan coba lagi.");
      setLoading(false);
    }
  }

  async function handleVerify(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const code = formData.get("code") as string;

    try {
      // Di better-auth, setelah enable, kita perlu verify menggunakan verifyTOTP
      const res = await twoFactor.verifyTotp({ 
        code,
      });

      if (res.error) {
        setError(res.error.message || "Kode tidak valid");
        setLoading(false);
        return;
      }

      // 2FA berhasil diaktifkan
      setIs2FAEnabled(true);
      setStep("initial");
      alert("✅ 2FA berhasil diaktifkan!");
      setLoading(false);
    } catch (err) {
      setError("Terjadi kesalahan. Silakan coba lagi.");
      setLoading(false);
    }
  }

  async function handleDisable2FA() {
    const confirmDisable = window.confirm(
      "⚠️ Apakah Anda yakin ingin menonaktifkan 2FA?\n\nIni akan mengurangi keamanan akun Anda."
    );
    
    if (!confirmDisable) return;

    setLoading(true);
    setError(null);

    try {
      const password = prompt("Masukkan password Anda untuk menonaktifkan 2FA:");
      
      if (!password) {
        setError("Password diperlukan untuk menonaktifkan 2FA");
        setLoading(false);
        return;
      }

      const res = await twoFactor.disable({
        password: password,
      });

      if (res.error) {
        setError(res.error.message || "Gagal menonaktifkan 2FA");
        setLoading(false);
        return;
      }

      setIs2FAEnabled(false);
      alert("2FA berhasil dinonaktifkan");
      setLoading(false);
    } catch (err) {
      setError("Terjadi kesalahan. Silakan coba lagi.");
      setLoading(false);
    }
  }

  function downloadBackupCodes() {
    const text = backupCodes.join("\n");
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "2fa-backup-codes.txt";
    a.click();
    URL.revokeObjectURL(url);
  }

  // Step 2: Setup QR Code
  if (step === "setup") {
    return (
      <div className="min-h-screen bg-black text-white p-6">
        <div className="max-w-2xl mx-auto space-y-6">
          <div>
            <button
              onClick={() => setStep("initial")}
              className="text-neutral-400 hover:text-white text-sm mb-4"
            >
              ← Kembali
            </button>
            <h1 className="text-3xl font-bold">Setup Two-Factor Authentication</h1>
          </div>

          {error && (
            <div className="p-3 bg-red-500/10 text-red-400 border border-red-500 rounded-md text-sm">
              {error}
            </div>
          )}

          <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6 space-y-6">
            <div>
              <h3 className="font-semibold mb-2">1️⃣ Scan QR Code</h3>
              <p className="text-sm text-neutral-400 mb-4">
                Gunakan aplikasi authenticator seperti Google Authenticator, Authy, atau 1Password
              </p>
              <div className="bg-white p-4 rounded-lg inline-block">
                <img src={qrCode} alt="QR Code" className="w-64 h-64" />
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-2">2️⃣ Atau Masukkan Manual</h3>
              <p className="text-sm text-neutral-400 mb-2">
                Jika tidak bisa scan QR, masukkan kode ini:
              </p>
              <div className="bg-neutral-800 p-3 rounded font-mono text-sm break-all">
                {secret}
              </div>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(secret);
                  alert("Kode berhasil disalin!");
                }}
                className="text-blue-400 hover:underline text-sm mt-2"
              >
                📋 Salin kode
              </button>
            </div>

            <div>
              <h3 className="font-semibold mb-2">3️⃣ Simpan Backup Codes</h3>
              <p className="text-sm text-neutral-400 mb-2">
                ⚠️ <strong>PENTING:</strong> Simpan kode backup ini di tempat aman. Gunakan jika Anda kehilangan akses ke authenticator.
              </p>
              <div className="bg-neutral-800 p-4 rounded space-y-1 font-mono text-sm">
                {backupCodes.map((code, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="text-neutral-500">{i + 1}.</span>
                    <span>{code}</span>
                  </div>
                ))}
              </div>
              <button
                onClick={downloadBackupCodes}
                className="text-blue-400 hover:underline text-sm mt-2"
              >
                💾 Download backup codes
              </button>
            </div>

            <button
              onClick={() => setStep("verify")}
              className="w-full bg-white text-black font-medium rounded-md px-4 py-2.5 transition hover:bg-gray-200"
            >
              Lanjutkan ke Verifikasi
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Step 3: Verify
  if (step === "verify") {
    return (
      <div className="min-h-screen bg-black text-white p-6">
        <div className="max-w-md mx-auto space-y-6">
          <div>
            <button
              onClick={() => setStep("setup")}
              className="text-neutral-400 hover:text-white text-sm mb-4"
            >
              ← Kembali
            </button>
            <h1 className="text-3xl font-bold">Verifikasi 2FA</h1>
            <p className="text-neutral-400 text-sm mt-2">
              Masukkan kode 6 digit dari aplikasi authenticator Anda
            </p>
          </div>

          {error && (
            <div className="p-3 bg-red-500/10 text-red-400 border border-red-500 rounded-md text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleVerify} className="space-y-4">
            <div>
              <label htmlFor="code" className="block text-sm mb-1">
                Kode Verifikasi
              </label>
              <input
                id="code"
                name="code"
                type="text"
                placeholder="000000"
                required
                maxLength={6}
                pattern="[0-9]{6}"
                autoComplete="off"
                autoFocus
                className="w-full rounded-md bg-neutral-900 border border-neutral-700 px-3 py-3 text-center text-2xl tracking-widest focus:outline-none focus:ring-2 focus:ring-white"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-white text-black font-medium rounded-md px-4 py-2.5 transition hover:bg-gray-200 disabled:opacity-60"
            >
              {loading ? "Memverifikasi..." : "Verifikasi & Aktifkan 2FA"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Step 1: Initial State
  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Keamanan Akun</h1>
          <p className="text-neutral-400 text-sm mt-2">
            Kelola pengaturan keamanan akun Anda
          </p>
        </div>

        {error && (
          <div className="p-3 bg-red-500/10 text-red-400 border border-red-500 rounded-md text-sm">
            {error}
          </div>
        )}

        <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6 space-y-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-lg">Two-Factor Authentication (2FA)</h3>
              <p className="text-sm text-neutral-400 mt-1">
                Tambahkan lapisan keamanan ekstra dengan mengharuskan kode verifikasi selain password saat login.
              </p>
              
              <div className="mt-4 flex items-center gap-3">
                <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                  is2FAEnabled 
                    ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                    : 'bg-neutral-800 text-neutral-400 border border-neutral-700'
                }`}>
                  {is2FAEnabled ? '✓ Aktif' : 'Tidak Aktif'}
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {!is2FAEnabled ? (
                  <button
                    onClick={handleEnable2FA}
                    disabled={loading}
                    className="bg-white text-black font-medium rounded-md px-4 py-2 transition hover:bg-gray-200 disabled:opacity-60"
                  >
                    {loading ? "Loading..." : "🔐 Aktifkan 2FA"}
                  </button>
                ) : (
                  <button
                    onClick={handleDisable2FA}
                    disabled={loading}
                    className="bg-red-600 text-white font-medium rounded-md px-4 py-2 transition hover:bg-red-700 disabled:opacity-60"
                  >
                    {loading ? "Loading..." : "Nonaktifkan 2FA"}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {is2FAEnabled && (
          <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
            <div className="flex gap-3">
              <svg className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div className="text-sm">
                <p className="text-blue-400 font-medium">2FA Aktif</p>
                <p className="text-blue-300/80 mt-1">
                  Saat login, Anda akan diminta memasukkan kode 6 digit dari aplikasi authenticator atau email.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}