-- CreateEnum
CREATE TYPE "public"."UraianKunjungan" AS ENUM ('KERJASAMA', 'KUNJUNGAN', 'SOSIALISASI', 'EVENT', 'WORKSHOP');

-- CreateEnum
CREATE TYPE "public"."UraianSiswa" AS ENUM ('PENDAFTARAN', 'KUNJUNGAN', 'MUTASI');

-- CreateEnum
CREATE TYPE "public"."TujuanSekolah" AS ENUM ('SMP', 'SMA', 'SMK');

-- CreateEnum
CREATE TYPE "public"."Status" AS ENUM ('PENDING', 'LANJUT', 'SELESAI');

-- CreateTable
CREATE TABLE "public"."Siswa" (
    "id_siswa" SERIAL NOT NULL,
    "uraian_kegiatan" "public"."UraianSiswa" NOT NULL,
    "nama_siswa" TEXT NOT NULL,
    "asal_sekolah" TEXT NOT NULL,
    "no_whatsapp" TEXT NOT NULL,
    "catatan_lanjutan" TEXT,
    "status" "public"."Status" NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "update_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Siswa_pkey" PRIMARY KEY ("id_siswa")
);

-- CreateTable
CREATE TABLE "public"."KunjunganSmk" (
    "id_kunjungan" SERIAL NOT NULL,
    "platform" TEXT NOT NULL,
    "uraian_kegiatan" "public"."UraianKunjungan" NOT NULL,
    "diterima_oleh" TEXT NOT NULL,
    "tanggal_kunjungan" TIMESTAMP(3) NOT NULL,
    "catatan_lanjutan" TEXT,
    "status" "public"."Status" NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "update_at" TIMESTAMP(3) NOT NULL,
    "siswaId" INTEGER NOT NULL,

    CONSTRAINT "KunjunganSmk_pkey" PRIMARY KEY ("id_kunjungan")
);

-- CreateTable
CREATE TABLE "public"."KunjunganGabungan" (
    "id_gabungan" SERIAL NOT NULL,
    "uraian_kegiatan" "public"."UraianKunjungan" NOT NULL,
    "diterima_oleh" TEXT NOT NULL,
    "tanggal_kunjungan" TIMESTAMP(3) NOT NULL,
    "asal_sekolah" TEXT NOT NULL,
    "tujuan_sekolah" "public"."TujuanSekolah" NOT NULL,
    "catatan_lanjutan" TEXT,
    "status" "public"."Status" NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "update_at" TIMESTAMP(3) NOT NULL,
    "siswaId" INTEGER NOT NULL,

    CONSTRAINT "KunjunganGabungan_pkey" PRIMARY KEY ("id_gabungan")
);

-- AddForeignKey
ALTER TABLE "public"."KunjunganSmk" ADD CONSTRAINT "KunjunganSmk_siswaId_fkey" FOREIGN KEY ("siswaId") REFERENCES "public"."Siswa"("id_siswa") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."KunjunganGabungan" ADD CONSTRAINT "KunjunganGabungan_siswaId_fkey" FOREIGN KEY ("siswaId") REFERENCES "public"."Siswa"("id_siswa") ON DELETE CASCADE ON UPDATE CASCADE;
