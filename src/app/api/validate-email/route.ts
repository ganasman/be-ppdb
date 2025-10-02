import { validateEmail } from '@/lib/validate-email-server';

export async function POST(request: Request) {
  try {
    const { email } = await request.json();
    
    if (!email) {
      return Response.json(
        { valid: false, reason: 'Email diperlukan' }, 
        { status: 400 }
      );
    }

    const result = await validateEmail(email);
    return Response.json(result);
  } catch (error) {
    console.error('❌ Validation error:', error);
    return Response.json(
      { valid: false, reason: 'Gagal memvalidasi email' }, 
      { status: 500 }
    );
  }
}