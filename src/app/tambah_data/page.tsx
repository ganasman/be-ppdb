"use client";

import React, { useState, useEffect } from 'react';

// =====================
// TYPES & INTERFACES
// =====================
interface Siswa {
  id_siswa: number;
  nama_siswa: string;
  asal_sekolah: string;
}

interface FormSiswaData {
  uraian_kegiatan: 'PENDAFTARAN' | 'KUNJUNGAN' | 'MUTASI';
  nama_siswa: string;
  asal_sekolah: string;
  no_whatsapp: string;
  catatan_lanjutan?: string;
  status: 'PENDING' | 'LANJUT' | 'SELESAI';
}

interface FormKunjunganSmkData {
  platform: string;
  uraian_kegiatan: 'KERJASAMA' | 'KUNJUNGAN' | 'SOSIALISASI' | 'EVENT' | 'WORKSHOP';
  diterima_oleh: string;
  tanggal_kunjungan: string;
  catatan_lanjutan?: string;
  status: 'PENDING' | 'LANJUT' | 'SELESAI';
  siswaId: number;
}

interface FormKunjunganGabunganData {
  uraian_kegiatan: 'KERJASAMA' | 'KUNJUNGAN' | 'SOSIALISASI' | 'EVENT' | 'WORKSHOP';
  diterima_oleh: string;
  tanggal_kunjungan: string;
  asal_sekolah: string;
  tujuan_sekolah: 'SMP' | 'SMA' | 'SMK';
  catatan_lanjutan?: string;
  status: 'PENDING' | 'LANJUT' | 'SELESAI';
  siswaId: number;
}

// =====================
// FORM SISWA COMPONENT
// =====================
const FormSiswa: React.FC = () => {
  const [formData, setFormData] = useState<FormSiswaData>({
    uraian_kegiatan: 'PENDAFTARAN',
    nama_siswa: '',
    asal_sekolah: '',
    no_whatsapp: '',
    catatan_lanjutan: '',
    status: 'PENDING'
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setMessage('Data siswa berhasil ditambahkan!');
      setFormData({
        uraian_kegiatan: 'PENDAFTARAN',
        nama_siswa: '',
        asal_sekolah: '',
        no_whatsapp: '',
        catatan_lanjutan: '',
        status: 'PENDING'
      });
    } catch (error) {
      setMessage('Error: Koneksi bermasalah');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-8 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-2xl border border-gray-700 backdrop-blur-sm">
      <div className="text-center mb-8">
        <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Form Tambah Siswa</h2>
        <p className="text-gray-400 text-sm">Kelola data siswa dengan mudah</p>
      </div>
      
      {message && (
        <div className={`mb-6 p-4 rounded-lg border-l-4 ${
          message.includes('Error') 
            ? 'bg-red-900/50 border-red-500 text-red-200' 
            : 'bg-green-900/50 border-green-500 text-green-200'
        }`}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-200 mb-2">
            Uraian Kegiatan
          </label>
          <select
            name="uraian_kegiatan"
            value={formData.uraian_kegiatan}
            onChange={handleInputChange}
            className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
            placeholder="Nama penerima"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-200 mb-2">
            Tanggal Kunjungan
          </label>
          <input
            type="datetime-local"
            name="tanggal_kunjungan"
            value={formData.tanggal_kunjungan}
            onChange={handleInputChange}
            className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-200 mb-2">
            Asal Sekolah
          </label>
          <input
            type="text"
            name="asal_sekolah"
            value={formData.asal_sekolah}
            onChange={handleInputChange}
            className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
            placeholder="Masukkan asal sekolah"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-200 mb-2">
            Tujuan Sekolah
          </label>
          <select
            name="tujuan_sekolah"
            value={formData.tujuan_sekolah}
            onChange={handleInputChange}
            className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
            required
          >
            <option value="SMP">SMP</option>
            <option value="SMA">SMA</option>
            <option value="SMK">SMK</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-200 mb-2">
            Status
          </label>
          <select
            name="status"
            value={formData.status}
            onChange={handleInputChange}
            className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
            required
          >
            <option value="PENDING">Pending</option>
            <option value="LANJUT">Lanjut</option>
            <option value="SELESAI">Selesai</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-200 mb-2">
            Catatan Lanjutan (Opsional)
          </label>
          <textarea
            name="catatan_lanjutan"
            value={formData.catatan_lanjutan}
            onChange={handleInputChange}
            rows={3}
            className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 resize-none"
            placeholder="Tambahkan catatan jika diperlukan..."
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-purple-500 to-purple-600 text-white py-3 px-6 rounded-lg hover:from-purple-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium shadow-lg"
        >
          {loading ? (
            <div className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Menyimpan...
            </div>
          ) : (
            'Tambah Kunjungan Gabungan'
          )}
        </button>
      </form>
    </div>
  );
};

// =====================
// MAIN PAGE COMPONENT WITH DEFAULT EXPORT
// =====================
export default function TambahDataPage() {
  const [activeForm, setActiveForm] = useState<'siswa' | 'smk' | 'gabungan'>('siswa');

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-slate-900 py-12 px-4">
      {/* Background Pattern */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,${encodeURIComponent('<svg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><g fill="none" fill-rule="evenodd"><g fill="#374151" fill-opacity="0.1"><circle cx="30" cy="30" r="2"/></g></g></svg>')}")`
        }}
      ></div>
      
      <div className="max-w-6xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 via-purple-500 to-green-500 rounded-2xl flex items-center justify-center shadow-2xl">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
          </div>
          <h1 className="text-4xl font-bold text-white mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-green-400 bg-clip-text text-transparent">
            Form Management System
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
            Kelola data siswa dan kunjungan dengan sistem yang modern, efisien, dan mudah digunakan
          </p>
        </div>
        
        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-2 shadow-2xl border border-gray-700">
            <div className="flex space-x-2">
              <button
                onClick={() => setActiveForm('siswa')}
                className={`px-6 py-3 rounded-xl transition-all duration-300 font-medium flex items-center space-x-2 ${
                  activeForm === 'siswa'
                    ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg transform scale-105'
                    : 'text-gray-300 hover:text-white hover:bg-gray-700/50'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span>Form Siswa</span>
              </button>
              <button
                onClick={() => setActiveForm('smk')}
                className={`px-6 py-3 rounded-xl transition-all duration-300 font-medium flex items-center space-x-2 ${
                  activeForm === 'smk'
                    ? 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg transform scale-105'
                    : 'text-gray-300 hover:text-white hover:bg-gray-700/50'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <span>Kunjungan SMK</span>
              </button>
              <button
                onClick={() => setActiveForm('gabungan')}
                className={`px-6 py-3 rounded-xl transition-all duration-300 font-medium flex items-center space-x-2 ${
                  activeForm === 'gabungan'
                    ? 'bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-lg transform scale-105'
                    : 'text-gray-300 hover:text-white hover:bg-gray-700/50'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <span>Kunjungan Gabungan</span>
              </button>
            </div>
          </div>
        </div>

        {/* Form Content with Transition */}
        <div className="transition-all duration-500 ease-in-out">
          {activeForm === 'siswa' && (
            <div className="animate-fadeIn">
              <FormSiswa />
            </div>
          )}
          {activeForm === 'smk' && (
            <div className="animate-fadeIn">
              <FormKunjunganSmk />
            </div>
          )}
          {activeForm === 'gabungan' && (
            <div className="animate-fadeIn">
              <FormKunjunganGabungan />
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-16 pb-8">
          <p className="text-gray-500 text-sm">
            © 2025 Form Management System. Dibuat dengan ❤️ untuk kemudahan pengelolaan data.
          </p>
        </div>
      </div>

      <style jsx>{`
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-in-out;
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
} bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            required
          >
            <option value="PENDAFTARAN">Pendaftaran</option>
            <option value="KUNJUNGAN">Kunjungan</option>
            <option value="MUTASI">Mutasi</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-200 mb-2">
            Nama Siswa
          </label>
          <input
            type="text"
            name="nama_siswa"
            value={formData.nama_siswa}
            onChange={handleInputChange}
            className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            placeholder="Masukkan nama siswa"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-200 mb-2">
            Asal Sekolah
          </label>
          <input
            type="text"
            name="asal_sekolah"
            value={formData.asal_sekolah}
            onChange={handleInputChange}
            className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            placeholder="Masukkan asal sekolah"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-200 mb-2">
            No WhatsApp
          </label>
          <input
            type="text"
            name="no_whatsapp"
            value={formData.no_whatsapp}
            onChange={handleInputChange}
            className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            placeholder="08xxxxxxxxxx"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-200 mb-2">
            Status
          </label>
          <select
            name="status"
            value={formData.status}
            onChange={handleInputChange}
            className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            required
          >
            <option value="PENDING">Pending</option>
            <option value="LANJUT">Lanjut</option>
            <option value="SELESAI">Selesai</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-200 mb-2">
            Catatan Lanjutan (Opsional)
          </label>
          <textarea
            name="catatan_lanjutan"
            value={formData.catatan_lanjutan}
            onChange={handleInputChange}
            rows={3}
            className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none"
            placeholder="Tambahkan catatan jika diperlukan..."
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 px-6 rounded-lg hover:from-blue-600 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium shadow-lg"
        >
          {loading ? (
            <div className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Menyimpan...
            </div>
          ) : (
            'Tambah Siswa'
          )}
        </button>
      </form>
    </div>
  );
};

// =====================
// FORM KUNJUNGAN SMK COMPONENT
// =====================
const FormKunjunganSmk: React.FC = () => {
  const [formData, setFormData] = useState<FormKunjunganSmkData>({
    platform: '',
    uraian_kegiatan: 'KUNJUNGAN',
    diterima_oleh: '',
    tanggal_kunjungan: '',
    catatan_lanjutan: '',
    status: 'PENDING',
    siswaId: 0
  });

  const [siswaList, setSiswaList] = useState<Siswa[]>([
    { id_siswa: 1, nama_siswa: "Ahmad Fadli", asal_sekolah: "SMPN 1 Jakarta" },
    { id_siswa: 2, nama_siswa: "Siti Nurhaliza", asal_sekolah: "SMPN 5 Bogor" },
    { id_siswa: 3, nama_siswa: "Budi Santoso", asal_sekolah: "SMAN 3 Bandung" }
  ]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'siswaId' ? parseInt(value) : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setMessage('Data kunjungan SMK berhasil ditambahkan!');
      setFormData({
        platform: '',
        uraian_kegiatan: 'KUNJUNGAN',
        diterima_oleh: '',
        tanggal_kunjungan: '',
        catatan_lanjutan: '',
        status: 'PENDING',
        siswaId: 0
      });
    } catch (error) {
      setMessage('Error: Koneksi bermasalah');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-8 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-2xl border border-gray-700 backdrop-blur-sm">
      <div className="text-center mb-8">
        <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Form Kunjungan SMK</h2>
        <p className="text-gray-400 text-sm">Kelola kunjungan ke SMK</p>
      </div>
      
      {message && (
        <div className={`mb-6 p-4 rounded-lg border-l-4 ${
          message.includes('Error') 
            ? 'bg-red-900/50 border-red-500 text-red-200' 
            : 'bg-green-900/50 border-green-500 text-green-200'
        }`}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-200 mb-2">
            Pilih Siswa
          </label>
          <select
            name="siswaId"
            value={formData.siswaId}
            onChange={handleInputChange}
            className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
            required
          >
            <option value={0}>Pilih siswa...</option>
            {siswaList.map((siswa) => (
              <option key={siswa.id_siswa} value={siswa.id_siswa}>
                {siswa.nama_siswa} - {siswa.asal_sekolah}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-200 mb-2">
            Platform
          </label>
          <input
            type="text"
            name="platform"
            value={formData.platform}
            onChange={handleInputChange}
            placeholder="Online/Offline"
            className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-200 mb-2">
            Uraian Kegiatan
          </label>
          <select
            name="uraian_kegiatan"
            value={formData.uraian_kegiatan}
            onChange={handleInputChange}
            className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
            required
          >
            <option value="KERJASAMA">Kerjasama</option>
            <option value="KUNJUNGAN">Kunjungan</option>
            <option value="SOSIALISASI">Sosialisasi</option>
            <option value="EVENT">Event</option>
            <option value="WORKSHOP">Workshop</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-200 mb-2">
            Diterima Oleh
          </label>
          <input
            type="text"
            name="diterima_oleh"
            value={formData.diterima_oleh}
            onChange={handleInputChange}
            className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
            placeholder="Nama penerima"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-200 mb-2">
            Tanggal Kunjungan
          </label>
          <input
            type="datetime-local"
            name="tanggal_kunjungan"
            value={formData.tanggal_kunjungan}
            onChange={handleInputChange}
            className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-200 mb-2">
            Status
          </label>
          <select
            name="status"
            value={formData.status}
            onChange={handleInputChange}
            className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
            required
          >
            <option value="PENDING">Pending</option>
            <option value="LANJUT">Lanjut</option>
            <option value="SELESAI">Selesai</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-200 mb-2">
            Catatan Lanjutan (Opsional)
          </label>
          <textarea
            name="catatan_lanjutan"
            value={formData.catatan_lanjutan}
            onChange={handleInputChange}
            rows={3}
            className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 resize-none"
            placeholder="Tambahkan catatan jika diperlukan..."
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-3 px-6 rounded-lg hover:from-green-600 hover:to-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium shadow-lg"
        >
          {loading ? (
            <div className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Menyimpan...
            </div>
          ) : (
            'Tambah Kunjungan SMK'
          )}
        </button>
      </form>
    </div>
  );
};

// =====================
// FORM KUNJUNGAN GABUNGAN COMPONENT
// =====================
const FormKunjunganGabungan: React.FC = () => {
  const [formData, setFormData] = useState<FormKunjunganGabunganData>({
    uraian_kegiatan: 'KUNJUNGAN',
    diterima_oleh: '',
    tanggal_kunjungan: '',
    asal_sekolah: '',
    tujuan_sekolah: 'SMP',
    catatan_lanjutan: '',
    status: 'PENDING',
    siswaId: 0
  });

  const [siswaList, setSiswaList] = useState<Siswa[]>([
    { id_siswa: 1, nama_siswa: "Ahmad Fadli", asal_sekolah: "SMPN 1 Jakarta" },
    { id_siswa: 2, nama_siswa: "Siti Nurhaliza", asal_sekolah: "SMPN 5 Bogor" },
    { id_siswa: 3, nama_siswa: "Budi Santoso", asal_sekolah: "SMAN 3 Bandung" }
  ]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'siswaId' ? parseInt(value) : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setMessage('Data kunjungan gabungan berhasil ditambahkan!');
      setFormData({
        uraian_kegiatan: 'KUNJUNGAN',
        diterima_oleh: '',
        tanggal_kunjungan: '',
        asal_sekolah: '',
        tujuan_sekolah: 'SMP',
        catatan_lanjutan: '',
        status: 'PENDING',
        siswaId: 0
      });
    } catch (error) {
      setMessage('Error: Koneksi bermasalah');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-8 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-2xl border border-gray-700 backdrop-blur-sm">
      <div className="text-center mb-8">
        <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Form Kunjungan Gabungan</h2>
        <p className="text-gray-400 text-sm">Kelola kunjungan gabungan</p>
      </div>
      
      {message && (
        <div className={`mb-6 p-4 rounded-lg border-l-4 ${
          message.includes('Error') 
            ? 'bg-red-900/50 border-red-500 text-red-200' 
            : 'bg-green-900/50 border-green-500 text-green-200'
        }`}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-200 mb-2">
            Pilih Siswa
          </label>
          <select
            name="siswaId"
            value={formData.siswaId}
            onChange={handleInputChange}
            className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
            required
          >
            <option value={0}>Pilih siswa...</option>
            {siswaList.map((siswa) => (
              <option key={siswa.id_siswa} value={siswa.id_siswa}>
                {siswa.nama_siswa} - {siswa.asal_sekolah}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-200 mb-2">
            Uraian Kegiatan
          </label>
          <select
            name="uraian_kegiatan"
            value={formData.uraian_kegiatan}
            onChange={handleInputChange}
            className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
            required
          >
            <option value="KERJASAMA">Kerjasama</option>
            <option value="KUNJUNGAN">Kunjungan</option>
            <option value="SOSIALISASI">Sosialisasi</option>
            <option value="EVENT">Event</option>
            <option value="WORKSHOP">Workshop</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-200 mb-2">
            Diterima Oleh
          </label>
          <input
            type="text"
            name="diterima_oleh"
            value={formData.diterima_oleh}
            onChange={handleInputChange}
            className="w-full px-4 py-3