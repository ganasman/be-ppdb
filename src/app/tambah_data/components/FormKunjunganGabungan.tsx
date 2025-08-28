// components/FormKunjunganGabungan.tsx
"use client";

import React, { useState } from 'react';
import { FormKunjunganGabunganData, } from '../types';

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

export default FormKunjunganGabungan;