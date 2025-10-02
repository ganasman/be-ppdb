import { betterAuth } from 'better-auth'
import { prismaAdapter } from 'better-auth/adapters/prisma'
import prisma from '@/lib/prisma'
import { emailOTP, twoFactor } from 'better-auth/plugins'
import { sendEmail, getVerificationEmailTemplate, get2FAEmailTemplate } from '@/lib/email'

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: 'postgresql',
  }),
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true, // Wajib verifikasi email
    sendResetPassword: async ({ user, url }) => {
      // Kirim email reset password
      await sendEmail({
        to: user.email,
        subject: 'Reset Password',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <h2>Reset Password</h2>
            <p>Klik link berikut untuk reset password Anda:</p>
            <a href="${url}" style="display: inline-block; background: #000; color: #fff; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 20px 0;">
              Reset Password
            </a>
            <p style="color: #666; font-size: 14px;">Link ini akan kadaluarsa dalam 1 jam.</p>
            <p style="color: #999; font-size: 12px;">Jika Anda tidak meminta reset password, abaikan email ini.</p>
          </div>
        `,
      })
    },
  },
  plugins: [
    // Plugin Email OTP untuk verifikasi email
    emailOTP({
      async sendVerificationOTP({ email, otp, type }) {
        if (type === 'email-verification') {
          await sendEmail({
            to: email,
            subject: 'Verifikasi Email Anda',
            html: getVerificationEmailTemplate(otp),
          })
        }
      },
      sendVerificationOnSignUp: true, // Kirim OTP otomatis saat sign up
      expiresIn: 600, // OTP berlaku 10 menit (600 detik)
    }),
    
    // Plugin Two-Factor Authentication
    twoFactor({
      issuer: 'Data-Sekolah-SMK', // Ganti dengan nama aplikasi Anda
      otpOptions: {
        async sendOTP({ user, otp }) {
          await sendEmail({
            to: user.email,
            subject: 'Kode Verifikasi Login - 2FA',
            html: get2FAEmailTemplate(otp),
          })
        },
        expiresIn: 300, // OTP berlaku 5 menit (300 detik)
      },
    }),
  ],
})