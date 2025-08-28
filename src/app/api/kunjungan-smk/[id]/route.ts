// app/api/kunjungan-smk/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '../../../../generated/prisma';

const prisma = new PrismaClient();

interface RouteParams {
  params: {
    id: string;
  };
}

// GET /api/kunjungan-smk/[id] - Get kunjungan SMK by ID
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const id = parseInt(params.id);
    
    if (isNaN(id)) {
      return NextResponse.json(
        { error: 'Invalid ID format' },
        { status: 400 }
      );
    }

    const kunjunganSmk = await prisma.kunjunganSmk.findUnique({
      where: {
        id_kunjungan: id
      },
      include: {
        siswa: true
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
  }
}

// PUT /api/kunjungan-smk/[id] - Update kunjungan SMK
export async function PUT(request: NextRequest, { params }: RouteParams) {
  try {
    const id = parseInt(params.id);
    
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

    // Check if siswa exists if siswaId is being updated
    if (body.siswaId) {
      const siswaExists = await prisma.siswa.findUnique({
        where: { id_siswa: parseInt(body.siswaId) }
      });

      if (!siswaExists) {
        return NextResponse.json(
          { error: 'Siswa not found' },
          { status: 400 }
        );
      }
    }

    // Prepare update data
    const updateData: any = {};
    const allowedFields = [
      'platform',
      'uraian_kegiatan',
      'diterima_oleh',
      'tanggal_kunjungan',
      'catatan_lanjutan',
      'status',
      'siswaId'
    ];

    allowedFields.forEach(field => {
      if (body[field] !== undefined) {
        if (field === 'tanggal_kunjungan') {
          updateData[field] = new Date(body[field]);
        } else if (field === 'siswaId') {
          updateData[field] = parseInt(body[field]);
        } else {
          updateData[field] = body[field];
        }
      }
    });

    const updatedKunjunganSmk = await prisma.kunjunganSmk.update({
      where: {
        id_kunjungan: id
      },
      data: updateData,
      include: {
        siswa: {
          select: {
            id_siswa: true,
            nama_siswa: true,
            asal_sekolah: true,
            no_whatsapp: true
          }
        }
      }
    });

    return NextResponse.json(updatedKunjunganSmk);
  } catch (error) {
    console.error('Error updating kunjungan SMK:', error);
    return NextResponse.json(
      { error: 'Failed to update kunjungan SMK' },
      { status: 500 }
    );
  }
}

// DELETE /api/kunjungan-smk/[id] - Delete kunjungan SMK
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const id = parseInt(params.id);
    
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

    return NextResponse.json({ message: 'Kunjungan SMK deleted successfully' });
  } catch (error) {
    console.error('Error deleting kunjungan SMK:', error);
    return NextResponse.json(
      { error: 'Failed to delete kunjungan SMK' },
      { status: 500 }
    );
  }
}// app/api/kunjungan-smk/[id]/route.js
import { NextResponse } from 'next/server';
import { PrismaClient } from '../../../../generated/prisma';

const prisma = new PrismaClient();

// GET /api/kunjungan-smk/[id] - Get kunjungan SMK by ID
export async function GET(request, { params }) {
  try {
    const id = parseInt(params.id);
    
    if (isNaN(id)) {
      return NextResponse.json(
        { error: 'Invalid ID format' },
        { status: 400 }
      );
    }

    const kunjunganSmk = await prisma.kunjunganSmk.findUnique({
      where: {
        id_kunjungan: id
      },
      include: {
        siswa: true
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
  }
}

// PUT /api/kunjungan-smk/[id] - Update kunjungan SMK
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

    // Check if siswa exists if siswaId is being updated
    if (body.siswaId) {
      const siswaExists = await prisma.siswa.findUnique({
        where: { id_siswa: parseInt(body.siswaId) }
      });

      if (!siswaExists) {
        return NextResponse.json(
          { error: 'Siswa not found' },
          { status: 400 }
        );
      }
    }

    // Prepare update data
    const updateData = {};
    const allowedFields = [
      'platform',
      'uraian_kegiatan',
      'diterima_oleh',
      'tanggal_kunjungan',
      'catatan_lanjutan',
      'status',
      'siswaId'
    ];

    allowedFields.forEach(field => {
      if (body[field] !== undefined) {
        if (field === 'tanggal_kunjungan') {
          updateData[field] = new Date(body[field]);
        } else if (field === 'siswaId') {
          updateData[field] = parseInt(body[field]);
        } else {
          updateData[field] = body[field];
        }
      }
    });

    const updatedKunjunganSmk = await prisma.kunjunganSmk.update({
      where: {
        id_kunjungan: id
      },
      data: updateData,
      include: {
        siswa: {
          select: {
            id_siswa: true,
            nama_siswa: true,
            asal_sekolah: true,
            no_whatsapp: true
          }
        }
      }
    });

    return NextResponse.json(updatedKunjunganSmk);
  } catch (error) {
    console.error('Error updating kunjungan SMK:', error);
    return NextResponse.json(
      { error: 'Failed to update kunjungan SMK' },
      { status: 500 }
    );
  }
}

// DELETE /api/kunjungan-smk/[id] - Delete kunjungan SMK
export async function DELETE(request, { params }) {
  try {
    const id = parseInt(params.id);
    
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

    return NextResponse.json({ message: 'Kunjungan SMK deleted successfully' });
  } catch (error) {
    console.error('Error deleting kunjungan SMK:', error);
    return NextResponse.json(
      { error: 'Failed to delete kunjungan SMK' },
      { status: 500 }
    );
  }
}