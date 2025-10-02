import { Resend } from 'resend'

// Inisialisasi Resend dengan API Key
const resend = new Resend(process.env.RESEND_API_KEY)

/**
 * Fungsi untuk mengirim email menggunakan Resend
 */
export async function sendEmail({
  to,
  subject,
  html,
}: {
  to: string
  subject: string
  html: string
}) {
  try {
    // Kirim email via Resend
    const { data, error } = await resend.emails.send({
      from: 'onboarding@resend.dev', // 👈 Domain Anda
      to,
      subject,
      html,
    })

    if (error) {
      console.error('❌ Error sending email:', error)
      throw error
    }

    console.log('✅ Email sent successfully:', data)
    return data
  } catch (error) {
    console.error('❌ Failed to send email:', error)
    throw error
  }
}

/**
 * Template email untuk OTP verifikasi
 */
export function getVerificationEmailTemplate(otp: string) {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .otp-box { 
            background: #f5f5f5; 
            padding: 20px; 
            text-align: center; 
            font-size: 32px; 
            font-weight: bold; 
            letter-spacing: 5px; 
            margin: 20px 0;
            border-radius: 8px;
          }
          .footer { color: #999; font-size: 12px; margin-top: 30px; }
        </style>
      </head>
      <body>
        <div class="container">
          <h2>Verifikasi Email Anda</h2>
          <p>Terima kasih telah mendaftar. Gunakan kode OTP berikut untuk memverifikasi email Anda:</p>
          
          <div class="otp-box">${otp}</div>
          
          <p style="color: #666;">Kode ini berlaku selama <strong>10 menit</strong>.</p>
          
          <div class="footer">
            <p>Jika Anda tidak mendaftar, abaikan email ini.</p>
          </div>
        </div>
      </body>
    </html>
  `
}

/**
 * Template email untuk 2FA login
 */
export function get2FAEmailTemplate(otp: string) {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .otp-box { 
            background: #f5f5f5; 
            padding: 20px; 
            text-align: center; 
            font-size: 32px; 
            font-weight: bold; 
            letter-spacing: 5px; 
            margin: 20px 0;
            border-radius: 8px;
          }
          .warning { 
            background: #fff3cd; 
            border-left: 4px solid #ffc107; 
            padding: 15px; 
            margin: 20px 0;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <h2>Kode Verifikasi Login</h2>
          <p>Seseorang mencoba login ke akun Anda. Gunakan kode berikut untuk melanjutkan:</p>
          
          <div class="otp-box">${otp}</div>
          
          <p style="color: #666;">Kode ini berlaku selama <strong>5 menit</strong>.</p>
          
          <div class="warning">
            <strong>⚠️ Perhatian:</strong> Jika bukan Anda yang login, segera amankan akun Anda!
          </div>
        </div>
      </body>
    </html>
  `
}