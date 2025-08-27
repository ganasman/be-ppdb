// =====================
// FILE: app/api/kunjungan-gabungan/route.ts
// =====================
import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const kunjunganGabungan = await prisma.kunjunganGabungan.create({
      data: {
        uraian_kegiatan: body.uraian_kegiatan,
        diterima_oleh: body.diterima_oleh,
        tanggal_kunjungan: new Date(body.tanggal_kunjungan),
        asal_sekolah: body.asal_sekolah,
        tujuan_sekolah: body.tujuan_sekolah,
        catatan_lanjutan: body.catatan_lanjutan || null,
        status: body.status,
        siswaId: body.siswaId,
      },
      include: {
        siswa: true,
      },
    });

    return NextResponse.json(kunjunganGabungan, { status: 201 });
  } catch (error) {
    console.error('Error creating kunjungan gabungan:', error);
    return NextResponse.json(
      { error: 'Failed to create kunjungan gabungan' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const kunjunganGabungan = await prisma.kunjunganGabungan.findMany({
      include: {
        siswa: true,
      },
      orderBy: {
        created_at: 'desc',
      },
    });

    return NextResponse.json(kunjunganGabungan);
  } catch (error) {
    console.error('Error fetching kunjungan gabungan:', error);
    return NextResponse.json(
      { error: 'Failed to fetch kunjungan gabungan' },
      { status: 500 }
    );
  }
}