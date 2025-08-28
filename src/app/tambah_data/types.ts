// types.ts
export interface Siswa {
  id_siswa: number;
  nama_siswa: string;
  asal_sekolah: string;
}

export interface FormSiswaData {
  uraian_kegiatan: 'PENDAFTARAN' | 'KUNJUNGAN' | 'MUTASI';
  nama_siswa: string;
  asal_sekolah: string;
  no_whatsapp: string;
  catatan_lanjutan?: string;
  status: 'PENDING' | 'LANJUT' | 'SELESAI';
}

export interface FormKunjunganSmkData {
  platform: string;
  uraian_kegiatan: 'KERJASAMA' | 'KUNJUNGAN' | 'SOSIALISASI' | 'EVENT' | 'WORKSHOP';
  diterima_oleh: string;
  tanggal_kunjungan: string;
  catatan_lanjutan?: string;
  status: 'PENDING' | 'LANJUT' | 'SELESAI';
  siswaId: number;
}

export interface FormKunjunganGabunganData {
  uraian_kegiatan: 'KERJASAMA' | 'KUNJUNGAN' | 'SOSIALISASI' | 'EVENT' | 'WORKSHOP';
  diterima_oleh: string;
  tanggal_kunjungan: string;
  asal_sekolah: string;
  tujuan_sekolah: 'SMP' | 'SMA' | 'SMK';
  catatan_lanjutan?: string;
  status: 'PENDING' | 'LANJUT' | 'SELESAI';
  siswaId: number;
}