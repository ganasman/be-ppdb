// app/api/kunjungan-gabungan/[id]/route.js
import { NextResponse } from 'next/server';
import { PrismaClient } from '../../../../generated/prisma';

const prisma = new PrismaClient();

// GET /api/kunjungan-gabungan/[id] - Get kunjungan gabungan by ID
export async function GET(request, { params }) {
  try {
    const id = parseInt(params.id);
    
    if (isNaN(id)) {
      return NextResponse.json(
        { error: 'Invalid ID format' },
        { status: 400 }
      );
    }

    const kunjunganGabungan = await prisma.kunjunganGabungan.findUnique({
      where: {
        id_gabungan: id
      },
    });

    if (!kunjunganGabungan) {
      return NextResponse.json(
        { error: 'Kunjungan gabungan not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(kunjunganGabungan);
  } catch (error) {
    console.error('Error fetching kunjungan gabungan by ID:', error);
    return NextResponse.json(
      { error: 'Failed to fetch kunjungan gabungan' },
      { status: 500 }
    );
  }
}

// PUT /api/kunjungan-gabungan/[id] - Update kunjungan gabungan
export async function PUT(request, { params }) {
  try {
    const id = parseInt(params.id);
    
    if (isNaN(id)) {
      return NextResponse.json(
        { error: 'Invalid ID format' },
        { status: 400 }
      );
    }

    const body = await request.json();
    
    // Check if kunjungan gabungan exists
    const existingKunjungan = await prisma.kunjunganGabungan.findUnique({
      where: { id_gabungan: id }
    });

    if (!existingKunjungan) {
      return NextResponse.json(
        { error: 'Kunjungan gabungan not found' },
        { status: 404 }
      );
    }

    // Validate enum values if provided
    if (body.uraian_kegiatan) {
      const validUraianKunjungan = ['KERJASAMA', 'KUNJUNGAN', 'SOSIALISASI', 'EVENT', 'WORKSHOP'];
      if (!validUraianKunjungan.includes(body.uraian_kegiatan)) {
        return NextResponse.json(
          { error: 'Invalid uraian_kegiatan value' },
          { status: 400 }
        );
      }
    }

    if (body.tujuan_sekolah) {
      const validTujuanSekolah = ['SMP', 'SMA', 'SMK'];
      if (!validTujuanSekolah.includes(body.tujuan_sekolah)) {
        return NextResponse.json(
          { error: 'Invalid tujuan_sekolah value' },
          { status: 400 }
        );
      }
    }

          if (body.status) {
      const validStatus = ['PENDING', 'LANJUT', 'SELESAI'];
      if (!validStatus.includes(body.status)) {
        return NextResponse.json(
          { error: 'Invalid status value' },
          { status: 400 }
        );
      }
    }


    // Prepare update data
    const updateData = {};
    const allowedFields = [
      'uraian_kegiatan',
      'diterima_oleh',
      'tanggal_kunjungan',
      'asal_sekolah',
      'tujuan_sekolah',
      'catatan_lanjutan',
      'status',
    ];

    allowedFields.forEach(field => {
      if (body[field] !== undefined) {
        if (field === 'tanggal_kunjungan') {
          updateData[field] = new Date(body[field]);
       } else {
          updateData[field] = body[field];
        }
      }
    });

    const updatedKunjunganGabungan = await prisma.kunjunganGabungan.update({
      where: {
        id_gabungan: id
      },
      data: updateData,
    });

    return NextResponse.json(updatedKunjunganGabungan);
  } catch (error) {
    console.error('Error updating kunjungan gabungan:', error);
    return NextResponse.json(
      { error: 'Failed to update kunjungan gabungan' },
      { status: 500 }
    );
  }
}

// DELETE /api/kunjungan-gabungan/[id] - Delete kunjungan gabungan
export async function DELETE(request, { params }) {
  try {
    const id = parseInt(params.id);
    
    if (isNaN(id)) {
      return NextResponse.json(
        { error: 'Invalid ID format' },
        { status: 400 }
      );
    }

    // Check if kunjungan gabungan exists
    const existingKunjungan = await prisma.kunjunganGabungan.findUnique({
      where: { id_gabungan: id }
    });

    if (!existingKunjungan) {
      return NextResponse.json(
        { error: 'Kunjungan gabungan not found' },
        { status: 404 }
      );
    }

    // Delete kunjungan gabungan
    await prisma.kunjunganGabungan.delete({
      where: {
        id_gabungan: id
      }
    });

    return NextResponse.json({ message: 'Kunjungan gabungan deleted successfully' });
  } catch (error) {
    console.error('Error deleting kunjungan gabungan:', error);
    return NextResponse.json(
      { error: 'Failed to delete kunjungan gabungan' },
      { status: 500 }
    );
  }
}