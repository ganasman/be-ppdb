/*
  Warnings:

  - You are about to drop the column `siswaId` on the `KunjunganGabungan` table. All the data in the column will be lost.
  - You are about to drop the column `siswaId` on the `KunjunganSmk` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."KunjunganGabungan" DROP CONSTRAINT "KunjunganGabungan_siswaId_fkey";

-- DropForeignKey
ALTER TABLE "public"."KunjunganSmk" DROP CONSTRAINT "KunjunganSmk_siswaId_fkey";

-- AlterTable
ALTER TABLE "public"."KunjunganGabungan" DROP COLUMN "siswaId";

-- AlterTable
ALTER TABLE "public"."KunjunganSmk" DROP COLUMN "siswaId";
