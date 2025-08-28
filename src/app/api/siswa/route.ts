// app/api/siswa/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '../../../generated/prisma';

const prisma = new PrismaClient();

// GET /api/siswa - Get all siswa data
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '100');
    const skip = (page - 1) * limit;

    const siswa = await prisma.siswa.findMany({
      skip,
      take: limit,
      orderBy: {
        created_at: 'desc'
      },
    });

    const total = await prisma.siswa.count();

    
    return NextResponse.json({
      data: siswa,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Error fetching siswa:', error);
    return NextResponse.json(
      { error: 'Failed to fetch siswa data' },
      { status: 500 }
    );
  }
}

// POST /api/siswa - Create new siswa
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate required fields
    const { uraian_kegiatan, nama_siswa, asal_sekolah, no_whatsapp, status } = body;
    
    if (!uraian_kegiatan || !nama_siswa || !asal_sekolah || !no_whatsapp || !status) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate enum values
    const validUraianSiswa = ['PENDAFTARAN', 'KUNJUNGAN', 'MUTASI'];
    const validStatus = ['PENDING', 'LANJUT', 'SELESAI'];

    if (!validUraianSiswa.includes(uraian_kegiatan)) {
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

    const siswa = await prisma.siswa.create({
      data: {
        uraian_kegiatan,
        nama_siswa,
        asal_sekolah,
        no_whatsapp,
        catatan_lanjutan: body.catatan_lanjutan || null,
        status
      }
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