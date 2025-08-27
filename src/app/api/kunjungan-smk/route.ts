// =====================
// FILE: app/api/kunjungan-smk/route.ts
// =====================
import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const kunjunganSmk = await prisma.kunjunganSmk.create({
      data: {
        platform: body.platform,
        uraian_kegiatan: body.uraian_kegiatan,
        diterima_oleh: body.diterima_oleh,
        tanggal_kunjungan: new Date(body.tanggal_kunjungan),
        catatan_lanjutan: body.catatan_lanjutan || null,
        status: body.status,
        siswaId: body.siswaId,
      },
      include: {
        siswa: true,
      },
    });

    return NextResponse.json(kunjunganSmk, { status: 201 });
  } catch (error) {
    console.error('Error creating kunjungan SMK:', error);
    return NextResponse.json(
      { error: 'Failed to create kunjungan SMK' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const kunjunganSmk = await prisma.kunjunganSmk.findMany({
      include: {
        siswa: true,
      },
      orderBy: {
        created_at: 'desc',
      },
    });

    return NextResponse.json(kunjunganSmk);
  } catch (error) {
    console.error('Error fetching kunjungan SMK:', error);
    return NextResponse.json(
      { error: 'Failed to fetch kunjungan SMK' },
      { status: 500 }
    );
  }
}
