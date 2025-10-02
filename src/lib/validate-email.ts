/**
 * Helper functions untuk validasi email (client-safe)
 */

/**
 * Helper: Cek apakah email menggunakan provider populer
 */
export function isPopularEmailProvider(email: string): boolean {
  const domain = email.split('@')[1]?.toLowerCase()
  const popularProviders = [
    'gmail.com',
    'yahoo.com',
    'yahoo.co.id',
    'outlook.com',
    'hotmail.com',
    'icloud.com',
    'aol.com',
    'protonmail.com',
    'proton.me',
    'zoho.com',
    'mail.com',
  ]
  
  return popularProviders.includes(domain || '')
}

/**
 * Helper: Deteksi typo pada domain email populer
 */
export function suggestEmailCorrection(email: string): string | null {
  const domain = email.split('@')[1]?.toLowerCase()
  const username = email.split('@')[0]
  
  const typoMap: { [key: string]: string } = {
    'gmail.con': 'gmail.com',
    'gmail.co': 'gmail.com',
    'gmial.com': 'gmail.com',
    'gmai.com': 'gmail.com',
    'yahoo.con': 'yahoo.com',
    'yahoo.co': 'yahoo.com',
    'yaho.com': 'yahoo.com',
    'hotmail.con': 'hotmail.com',
    'hotmail.co': 'hotmail.com',
    'outlook.con': 'outlook.com',
  }
  
  if (domain && typoMap[domain]) {
    return `${username}@${typoMap[domain]}`
  }
  
  return null
}