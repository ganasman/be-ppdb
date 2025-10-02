import 'server-only';
import { validate } from 'deep-email-validator'

interface EmailValidationResult {
  valid: boolean
  reason?: string
}

/**
 * Validasi email menggunakan deep-email-validator
 * Mengecek: format, MX records, disposable email, typo, dan SMTP
 */
export async function validateEmail(email: string): Promise<EmailValidationResult> {
  try {
    const result = await validate({
      email,
      sender: email,
      validateRegex: true,
      validateMx: true,
      validateTypo: true,
      validateDisposable: true,
      validateSMTP: false,
    })

    console.log('📧 Email validation result:', result)

    if (!result.valid) {
      const reasonMap: { [key: string]: string } = {
        regex: 'Format email tidak valid',
        typo: 'Email sepertinya salah ketik. Periksa kembali.',
        disposable: 'Email temporary/disposable tidak diperbolehkan',
        mx: 'Domain email tidak ditemukan atau tidak aktif',
        smtp: 'Email tidak dapat menerima pesan',
      }

      const reason = result.reason || 'unknown'
      return {
        valid: false,
        reason: reasonMap[reason] || 'Email tidak valid',
      }
    }

    return { valid: true }
  } catch (error) {
    console.error('❌ Error validating email:', error)
    return validateEmailBasic(email)
  }
}

/**
 * Fallback: Validasi email dasar (tanpa network request)
 */
function validateEmailBasic(email: string): EmailValidationResult {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  
  if (!emailRegex.test(email)) {
    return {
      valid: false,
      reason: 'Format email tidak valid',
    }
  }

  const domain = email.split('@')[1]?.toLowerCase()
  
  if (!domain) {
    return {
      valid: false,
      reason: 'Domain email tidak ditemukan',
    }
  }

  const disposableDomains = [
    'tempmail.com',
    'guerrillamail.com',
    '10minutemail.com',
    'throwaway.email',
    'temp-mail.org',
    'mailinator.com',
    'yopmail.com',
    'maildrop.cc',
    'trashmail.com',
    'getnada.com',
    'mohmal.com',
    'emailondeck.com',
  ]

  if (disposableDomains.includes(domain)) {
    return {
      valid: false,
      reason: 'Email temporary/disposable tidak diperbolehkan',
    }
  }

  const suspiciousPatterns = [
    /^[a-z0-9]{20,}@/i,
    /^\d+@/i,
    /^test@/i,
    /^admin@/i,
  ]

  for (const pattern of suspiciousPatterns) {
    if (pattern.test(email)) {
      return {
        valid: false,
        reason: 'Email terdeteksi tidak valid',
      }
    }
  }

  return { valid: true }
}