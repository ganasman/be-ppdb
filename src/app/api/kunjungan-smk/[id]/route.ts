// app/api/kunjungan-smk/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '../../../../generated/prisma';

const prisma = new PrismaClient();

interface RouteParams {
  params: Promise<{
    id: string;
  }>;
}

// DELETE /api/kunjungan-smk/[id] - Delete kunjungan SMK
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const { id: idParam } = await params;
    const id = parseInt(idParam);
    
    if (isNaN(id)) {
      return NextResponse.json(
        { error: 'Invalid ID format' },
        { status: 400 }
      );
    }

    // Check if kunjungan SMK exists
    const existingKunjungan = await prisma.kunjunganSmk.findUnique({
      where: { id_kunjungan: id }
    });

    if (!existingKunjungan) {
      return NextResponse.json(
        { error: 'Kunjungan SMK not found' },
        { status: 404 }
      );
    }

    // Delete kunjungan SMK
    await prisma.kunjunganSmk.delete({
      where: {
        id_kunjungan: id
      }
    });

    return NextResponse.json({ 
      message: 'Kunjungan SMK deleted successfully',
      deletedId: id
    });
  } catch (error: any) {
    console.error('Error deleting kunjungan SMK:', error);
    
    // Handle specific Prisma errors
    if (error.code === 'P2025') {
      return NextResponse.json(
        { error: 'Kunjungan SMK not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(
      { error: 'Failed to delete kunjungan SMK' },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}

// GET /api/kunjungan-smk/[id] - Get kunjungan SMK by ID
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { id: idParam } = await params;
    const id = parseInt(idParam);
    
    if (isNaN(id)) {
      return NextResponse.json(
        { error: 'Invalid ID format' },
        { status: 400 }
      );
    }

    // Remove the siswa include since it doesn't exist in your schema
    const kunjunganSmk = await prisma.kunjunganSmk.findUnique({
      where: {
        id_kunjungan: id
      }
    });

    if (!kunjunganSmk) {
      return NextResponse.json(
        { error: 'Kunjungan SMK not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(kunjunganSmk);
  } catch (error) {
    console.error('Error fetching kunjungan SMK by ID:', error);
    return NextResponse.json(
      { error: 'Failed to fetch kunjungan SMK' },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}

// PUT /api/kunjungan-smk/[id] - Update kunjungan SMK
export async function PUT(request: NextRequest, { params }: RouteParams) {
  try {
    const { id: idParam } = await params;
    const id = parseInt(idParam);
    
    if (isNaN(id)) {
      return NextResponse.json(
        { error: 'Invalid ID format' },
        { status: 400 }
      );
    }

    const body = await request.json();
    
    // Check if kunjungan SMK exists
    const existingKunjungan = await prisma.kunjunganSmk.findUnique({
      where: { id_kunjungan: id }
    });

    if (!existingKunjungan) {
      return NextResponse.json(
        { error: 'Kunjungan SMK not found' },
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

    if (body.status) {
      const validStatus = ['PENDING', 'LANJUT', 'SELESAI'];
      if (!validStatus.includes(body.status)) {
        return NextResponse.json(
          { error: 'Invalid status value' },
          { status: 400 }
        );
      }
    }

    // Prepare update data (removed siswaId handling since it's not in your schema)
    const updateData: any = {};
    const allowedFields = [
      'platform',
      'uraian_kegiatan',
      'diterima_oleh',
      'tanggal_kunjungan',
      'catatan_lanjutan',
      'status'
      // Removed 'siswaId' since it's not part of your kunjungan-smk schema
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

    // Update without siswa include since the relation doesn't exist
    const updatedKunjunganSmk = await prisma.kunjunganSmk.update({
      where: {
        id_kunjungan: id
      },
      data: updateData
    });

    return NextResponse.json(updatedKunjunganSmk);
  } catch (error) {
    console.error('Error updating kunjungan SMK:', error);
    return NextResponse.json(
      { error: 'Failed to update kunjungan SMK' },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}