// app/api/kunjungan-gabungan/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '../../../generated/prisma';

const prisma = new PrismaClient();

// GET /api/kunjungan-gabungan - Get all kunjungan gabungan data
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '100');
    const skip = (page - 1) * limit;

    const kunjunganGabungan = await prisma.kunjunganGabungan.findMany({
      skip,
      take: limit,
      orderBy: {
        created_at: 'desc'
      },
    });

    const total = await prisma.kunjunganGabungan.count();

    return NextResponse.json({
      data: kunjunganGabungan,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Error fetching kunjungan gabungan:', error);
    return NextResponse.json(
      { error: 'Failed to fetch kunjungan gabungan data' },
      { status: 500 }
    );
  }
}

// POST /api/kunjungan-gabungan - Create new kunjungan gabungan
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate required fields
    const { 
      uraian_kegiatan, 
      diterima_oleh, 
      tanggal_kunjungan, 
      asal_sekolah,
      tujuan_sekolah,
      status, 
    } = body;
    
    if (!uraian_kegiatan || !diterima_oleh || !tanggal_kunjungan || !asal_sekolah || !tujuan_sekolah || !status ) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate enum values
    const validUraianKunjungan = ['KERJASAMA', 'KUNJUNGAN', 'SOSIALISASI', 'EVENT', 'WORKSHOP'];
    const validTujuanSekolah = ['SMP', 'SMA', 'SMK'];
    const validStatus = ['PENDING', 'LANJUT', 'SELESAI'];

    if (!validUraianKunjungan.includes(uraian_kegiatan)) {
      return NextResponse.json(
        { error: 'Invalid uraian_kegiatan value' },
        { status: 400 }
      );
    }

    if (!validTujuanSekolah.includes(tujuan_sekolah)) {
      return NextResponse.json(
        { error: 'Invalid tujuan_sekolah value' },
        { status: 400 }
      );
    }

    if (!validStatus.includes(status)) {
      return NextResponse.json(
        { error: 'Invalid status value' },
        { status: 400 }
      );
    }


    const kunjunganGabungan = await prisma.kunjunganGabungan.create({
      data: {
        uraian_kegiatan,
        diterima_oleh,
        tanggal_kunjungan: new Date(tanggal_kunjungan),
        asal_sekolah,
        tujuan_sekolah,
        catatan_lanjutan: body.catatan_lanjutan || null,
        status,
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