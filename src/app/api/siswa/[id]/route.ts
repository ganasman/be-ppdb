// app/api/siswa/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '../../../../generated/prisma';

const prisma = new PrismaClient();

interface RouteParams {
  params: Promise<{
    id: string;
  }>;
}

// GET /api/siswa/[id] - Get siswa by ID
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

    const siswa = await prisma.siswa.findUnique({
      where: {
        id_siswa: id
      },
    });

    if (!siswa) {
      return NextResponse.json(
        { error: 'Siswa not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(siswa);
  } catch (error) {
    console.error('Error fetching siswa by ID:', error);
    return NextResponse.json(
      { error: 'Failed to fetch siswa' },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}

// PUT /api/siswa/[id] - Update siswa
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
    
    // Check if siswa exists
    const existingSiswa = await prisma.siswa.findUnique({
      where: { id_siswa: id }
    });

    if (!existingSiswa) {
      return NextResponse.json(
        { error: 'Siswa not found' },
        { status: 404 }
      );
    }

    // Validate enum values if provided
    if (body.uraian_kegiatan) {
      const validUraianSiswa = ['PENDAFTARAN', 'KUNJUNGAN', 'MUTASI'];
      if (!validUraianSiswa.includes(body.uraian_kegiatan)) {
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

    // Prepare update data
    const updateData: any = {};
    const allowedFields = [
      'uraian_kegiatan', 
      'nama_siswa', 
      'asal_sekolah', 
      'no_whatsapp', 
      'catatan_lanjutan', 
      'status'
    ];

    allowedFields.forEach(field => {
      if (body[field] !== undefined) {
        updateData[field] = body[field];
      }
    });

    const updatedSiswa = await prisma.siswa.update({
      where: {
        id_siswa: id
      },
      data: updateData
    });

    return NextResponse.json(updatedSiswa);
  } catch (error) {
    console.error('Error updating siswa:', error);
    return NextResponse.json(
      { error: 'Failed to update siswa' },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}

// DELETE /api/siswa/[id] - Delete siswa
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

    // Check if siswa exists
    const existingSiswa = await prisma.siswa.findUnique({
      where: { id_siswa: id }
    });

    if (!existingSiswa) {
      return NextResponse.json(
        { error: 'Siswa not found' },
        { status: 404 }
      );
    }

    // Delete siswa (related kunjungan will be deleted automatically due to cascade)
    await prisma.siswa.delete({
      where: {
        id_siswa: id
      }
    });

    return NextResponse.json({ message: 'Siswa deleted successfully' });
  } catch (error) {
    console.error('Error deleting siswa:', error);
    return NextResponse.json(
      { error: 'Failed to delete siswa' },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}