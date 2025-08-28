// app/api/kunjungan-smk/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '../../../generated/prisma';

const prisma = new PrismaClient();

// GET /api/kunjungan-smk - Get all kunjungan SMK data
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '100');
    const skip = (page - 1) * limit;

    const kunjunganSmk = await prisma.kunjunganSmk.findMany({
      skip,
      take: limit,
      orderBy: {
        created_at: 'desc'
      }
      // Removed the include since there's no relation in your schema
    });

    const total = await prisma.kunjunganSmk.count();

    return NextResponse.json({
      data: kunjunganSmk,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Error fetching kunjungan SMK:', error);
    return NextResponse.json(
      { error: 'Failed to fetch kunjungan SMK data' },
      { status: 500 }
    );
  }
}

// POST /api/kunjungan-smk - Create new kunjungan SMK
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate required fields based on your actual schema
    const { 
      platform, 
      uraian_kegiatan, 
      diterima_oleh, 
      tanggal_kunjungan, 
      status
    } = body;
    
    if (!platform || !uraian_kegiatan || !diterima_oleh || !tanggal_kunjungan || !status) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate enum values
    const validUraianKunjungan = ['KERJASAMA', 'KUNJUNGAN', 'SOSIALISASI', 'EVENT', 'WORKSHOP'];
    const validStatus = ['PENDING', 'LANJUT', 'SELESAI'];

    if (!validUraianKunjungan.includes(uraian_kegiatan)) {
      return NextResponse.json(
        { error: 'Invalid uraian_kegiatan value' },
        { status: 400 }
      );
    }

    if (!validStatus.includes(status)) {
      return NextResponse.json(
        { error: 'Invalid status value' },
        { status: 400 }
      );
    }

    const kunjunganSmk = await prisma.kunjunganSmk.create({
      data: {
        platform,
        uraian_kegiatan,
        diterima_oleh,
        tanggal_kunjungan: new Date(tanggal_kunjungan),
        catatan_lanjutan: body.catatan_lanjutan || null,
        status
        // Removed siswaId since it doesn't exist in your schema
      }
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