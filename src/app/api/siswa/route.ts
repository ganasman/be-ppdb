// =====================
// FILE: app/api/siswa/route.ts
// =====================
import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const siswa = await prisma.siswa.create({
      data: {
        uraian_kegiatan: body.uraian_kegiatan,
        nama_siswa: body.nama_siswa,
        asal_sekolah: body.asal_sekolah,
        no_whatsapp: body.no_whatsapp,
        catatan_lanjutan: body.catatan_lanjutan || null,
        status: body.status,
      },
    });

    return NextResponse.json(siswa, { status: 201 });
  } catch (error) {
    console.error('Error creating siswa:', error);
    return NextResponse.json(
      { error: 'Failed to create siswa' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const siswa = await prisma.siswa.findMany({
      orderBy: {
        created_at: 'desc',
      },
    });

    return NextResponse.json(siswa);
  } catch (error) {
    console.error('Error fetching siswa:', error);
    return NextResponse.json(
      { error: 'Failed to fetch siswa' },
      { status: 500 }
    );
  }
}