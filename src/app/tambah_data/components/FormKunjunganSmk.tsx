// components/FormKunjunganSmk.tsx
"use client";

import React, { useState } from 'react';
import { FormKunjunganSmkData, } from '../types';

const FormKunjunganSmk: React.FC = () => {
  const [formData, setFormData] = useState<FormKunjunganSmkData>({
    platform: '',
    uraian_kegiatan: 'KUNJUNGAN',
    diterima_oleh: '',
    tanggal_kunjungan: '',
    catatan_lanjutan: '',
    status: 'PENDING'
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
      const response = await fetch('/api/kunjungan-smk', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to create kunjungan SMK');
      }

      setMessage('Data kunjungan SMK berhasil ditambahkan!');
      
      // Reset form
      setFormData({
        platform: '',
        uraian_kegiatan: 'KUNJUNGAN',
        diterima_oleh: '',
        tanggal_kunjungan: '',
        catatan_lanjutan: '',
        status: 'PENDING'
      });

    } catch (error) {
      console.error('Error submitting form:', error);
      setMessage(`Error: ${error instanceof Error ? error.message : 'Koneksi bermasalah'}`);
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

export default FormKunjunganSmk;