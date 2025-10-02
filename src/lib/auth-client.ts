import { createAuthClient } from 'better-auth/react'
import { emailOTPClient, twoFactorClient } from 'better-auth/client/plugins'

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  plugins: [
    emailOTPClient(),
    twoFactorClient(),
  ],
})

// Export semua fungsi yang dibutuhkan
export const { 
  signIn, 
  signUp, 
  signOut,
  useSession,
} = authClient

// Export fungsi untuk email verification
export const verifyEmail = authClient.emailOtp.verifyEmail
export const sendVerificationEmail = authClient.emailOtp.sendVerificationEmail

// Export fungsi untuk 2FA
export const twoFactor = authClient.twoFactor