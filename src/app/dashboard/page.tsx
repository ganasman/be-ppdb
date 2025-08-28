"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from "next/navigation";

import { 
  CalendarDays, 
  Users, 
  School, 
  BarChart3, 
  Download, 
  Edit, 
  Save, 
  X,
  Filter,
  Plus,
  Search,
  Eye
} from 'lucide-react';
import Link from 'next/link';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('siswa');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const router = useRouter();

  // State for database data
  const [siswaData, setSiswaData] = useState([]);
  const [kunjunganSmkData, setKunjunganSmkData] = useState([]);
  const [kunjunganGabunganData, setKunjunganGabunganData] = useState([]);

  // Fetch data from API
  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const [siswaResponse, kunjunganSmkResponse, kunjunganGabunganResponse] = await Promise.all([
        fetch('/api/siswa'),
        fetch('/api/kunjungan-smk'),
        fetch('/api/kunjungan-gabungan')
      ]);

      // Enhanced error logging to identify which endpoint is failing
      if (!siswaResponse.ok) {
        console.error('Siswa API failed:', siswaResponse.status, siswaResponse.statusText);
        const errorText = await siswaResponse.text();
        console.error('Siswa API error details:', errorText);
        throw new Error(`Siswa API failed: ${siswaResponse.status} ${siswaResponse.statusText}`);
      }
      
      if (!kunjunganSmkResponse.ok) {
        console.error('Kunjungan SMK API failed:', kunjunganSmkResponse.status, kunjunganSmkResponse.statusText);
        const errorText = await kunjunganSmkResponse.text();
        console.error('Kunjungan SMK API error details:', errorText);
        throw new Error(`Kunjungan SMK API failed: ${kunjunganSmkResponse.status} ${kunjunganSmkResponse.statusText}`);
      }
      
      if (!kunjunganGabunganResponse.ok) {
        console.error('Kunjungan Gabungan API failed:', kunjunganGabunganResponse.status, kunjunganGabunganResponse.statusText);
        const errorText = await kunjunganGabunganResponse.text();
        console.error('Kunjungan Gabungan API error details:', errorText);
        throw new Error(`Kunjungan Gabungan API failed: ${kunjunganGabunganResponse.status} ${kunjunganGabunganResponse.statusText}`);
      }

      const [siswaResult, kunjunganSmkResult, kunjunganGabunganResult] = await Promise.all([
        siswaResponse.json(),
        kunjunganSmkResponse.json(),
        kunjunganGabunganResponse.json()
      ]);

      console.log('API Results:', {
        siswa: siswaResult,
        kunjunganSmk: kunjunganSmkResult,
        kunjunganGabungan: kunjunganGabunganResult
      });

      // Extract data from API response structure
      setSiswaData(siswaResult.data || siswaResult || []);
      setKunjunganSmkData(kunjunganSmkResult.data || kunjunganSmkResult || []);
      setKunjunganGabunganData(kunjunganGabunganResult.data || kunjunganGabunganResult || []);
      } catch (err) {
      setError(err.message);
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Stats calculation
  const stats = {
    totalSiswa: siswaData.length,
    pendingCount: [...siswaData, ...kunjunganSmkData, ...kunjunganGabunganData].filter(item => item.status === 'PENDING').length,
    selesaiCount: [...siswaData, ...kunjunganSmkData, ...kunjunganGabunganData].filter(item => item.status === 'SELESAI').length,
    totalKunjungan: kunjunganSmkData.length + kunjunganGabunganData.length
  };

  // Filter data by date range
  const filterByDate = (data) => {
    if (!dateFrom && !dateTo) return data;
    
    return data.filter(item => {
      const itemDate = new Date(item.created_at);
      const fromDate = dateFrom ? new Date(dateFrom) : new Date('1900-01-01');
      const toDate = dateTo ? new Date(dateTo + 'T23:59:59') : new Date('2099-12-31');
      
      return itemDate >= fromDate && itemDate <= toDate;
    });
  };

  // Search filter
  const filterBySearch = (data, searchFields) => {
    if (!searchTerm) return data;
    
    return data.filter(item =>
      searchFields.some(field =>
        item[field]?.toString().toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  };

  // Get filtered data
  const getFilteredSiswa = () => {
    let filtered = filterByDate(siswaData);
    filtered = filterBySearch(filtered, ['nama_siswa', 'asal_sekolah', 'uraian_kegiatan', 'status']);
    return filtered;
  };

  const getFilteredKunjunganSmk = () => {
    let filtered = filterByDate(kunjunganSmkData);
    filtered = filterBySearch(filtered, ['platform', 'uraian_kegiatan', 'diterima_oleh', 'status']);
    return filtered;
  };

  const getFilteredKunjunganGabungan = () => {
    let filtered = filterByDate(kunjunganGabunganData);
    filtered = filterBySearch(filtered, ['uraian_kegiatan', 'diterima_oleh', 'asal_sekolah', 'tujuan_sekolah', 'status']);
    return filtered;
  };

  // Export to Excel functionality
  const exportToExcel = () => {
    let dataToExport = [];
    let filename = '';
    
    switch(activeTab) {
      case 'siswa':
        dataToExport = getFilteredSiswa();
        filename = 'Data_Siswa';
        break;
      case 'kunjungan-smk':
        dataToExport = getFilteredKunjunganSmk();
        filename = 'Data_Kunjungan_SMK';
        break;
      case 'kunjungan-gabungan':
        dataToExport = getFilteredKunjunganGabungan();
        filename = 'Data_Kunjungan_Gabungan';
        break;
    }

    // Convert to CSV format
    if (dataToExport.length === 0) {
      alert('Tidak ada data untuk diekspor');
      return;
    }

    const headers = Object.keys(dataToExport[0]);
    const csvContent = [
      headers.join(','),
      ...dataToExport.map(row => 
        headers.map(header => {
          const value = row[header];
          return typeof value === 'string' && value.includes(',') ? `"${value}"` : value;
        }).join(',')
      )
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Edit functions
  const startEdit = (item) => {
    setEditingId(item.id_siswa || item.id_kunjungan || item.id_gabungan);
    setEditData({...item});
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditData({});
  };

  const saveEdit = async () => {
    try {
      let endpoint = '';
      let id = '';
      
      switch(activeTab) {
        case 'siswa':
          endpoint = '/api/siswa';
          id = editingId;
          break;
        case 'kunjungan-smk':
          endpoint = '/api/kunjungan-smk';
          id = editingId;
          break;
        case 'kunjungan-gabungan':
          endpoint = '/api/kunjungan-gabungan';
          id = editingId;
          break;
      }

      const response = await fetch(`${endpoint}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(editData),
      });

      if (!response.ok) {
        throw new Error('Failed to update data');
      }

      // Refresh data after successful update
      await fetchData();
      
      setEditingId(null);
      setEditData({});
    } catch (err) {
      console.error('Error updating data:', err);
      alert('Gagal memperbarui data. Silakan coba lagi.');
    }
  };

  const handleInputChange = (field, value) => {
    setEditData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Format date for display
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Status badge component
  const StatusBadge = ({ status }) => {
    const getStatusColor = (status) => {
      switch(status) {
        case 'PENDING': return 'bg-yellow-600 text-yellow-100';
        case 'LANJUT': return 'bg-blue-600 text-blue-100';
        case 'SELESAI': return 'bg-green-600 text-green-100';
        default: return 'bg-gray-600 text-gray-100';
      }
    };

    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(status)}`}>
        {status}
      </span>
    );
  };

  // Loading component
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-300">Memuat data...</p>
        </div>
      </div>
    );
  }

  // Error component
  if (error) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-400 text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-red-400 mb-2">Error Loading Data</h2>
          <p className="text-gray-300 mb-4">{error}</p>
          <button 
            onClick={fetchData}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition-colors"
          >
            Coba Lagi
          </button>
        </div>
      </div>
    );
  }

  // Table components
  const SiswaTable = () => {
    const data = getFilteredSiswa();
    
    return (
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="text-left p-4 text-gray-300">ID</th>
              <th className="text-left p-4 text-gray-300">Uraian Kegiatan</th>
              <th className="text-left p-4 text-gray-300">Nama Siswa</th>
              <th className="text-left p-4 text-gray-300">Asal Sekolah</th>
              <th className="text-left p-4 text-gray-300">WhatsApp</th>
              <th className="text-left p-4 text-gray-300">Catatan</th>
              <th className="text-left p-4 text-gray-300">Status</th>
              <th className="text-left p-4 text-gray-300">Tanggal Dibuat</th>
              <th className="text-left p-4 text-gray-300">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item.id_siswa} className="border-b border-gray-700 hover:bg-gray-800">
                <td className="p-4 text-gray-100">{item.id_siswa}</td>
                <td className="p-4">
                  {editingId === item.id_siswa ? (
                    <select 
                      value={editData.uraian_kegiatan} 
                      onChange={(e) => handleInputChange('uraian_kegiatan', e.target.value)}
                      className="bg-gray-700 text-white px-2 py-1 rounded"
                    >
                      <option value="PENDAFTARAN">PENDAFTARAN</option>
                      <option value="KUNJUNGAN">KUNJUNGAN</option>
                      <option value="MUTASI">MUTASI</option>
                    </select>
                  ) : (
                    <span className="text-gray-100">{item.uraian_kegiatan}</span>
                  )}
                </td>
                <td className="p-4">
                  {editingId === item.id_siswa ? (
                    <input 
                      value={editData.nama_siswa} 
                      onChange={(e) => handleInputChange('nama_siswa', e.target.value)}
                      className="bg-gray-700 text-white px-2 py-1 rounded w-full"
                    />
                  ) : (
                    <span className="text-gray-100">{item.nama_siswa}</span>
                  )}
                </td>
                <td className="p-4">
                  {editingId === item.id_siswa ? (
                    <input 
                      value={editData.asal_sekolah} 
                      onChange={(e) => handleInputChange('asal_sekolah', e.target.value)}
                      className="bg-gray-700 text-white px-2 py-1 rounded w-full"
                    />
                  ) : (
                    <span className="text-gray-100">{item.asal_sekolah}</span>
                  )}
                </td>
                <td className="p-4">
                  {editingId === item.id_siswa ? (
                    <input 
                      value={editData.no_whatsapp} 
                      onChange={(e) => handleInputChange('no_whatsapp', e.target.value)}
                      className="bg-gray-700 text-white px-2 py-1 rounded w-full"
                    />
                  ) : (
                    <span className="text-gray-100">{item.no_whatsapp}</span>
                  )}
                </td>
                <td className="p-4">
                  {editingId === item.id_siswa ? (
                    <textarea 
                      value={editData.catatan_lanjutan || ''} 
                      onChange={(e) => handleInputChange('catatan_lanjutan', e.target.value)}
                      className="bg-gray-700 text-white px-2 py-1 rounded w-full resize-none"
                      rows="2"
                    />
                  ) : (
                    <span className="text-gray-100">{item.catatan_lanjutan || '-'}</span>
                  )}
                </td>
                <td className="p-4">
                  {editingId === item.id_siswa ? (
                    <select 
                      value={editData.status} 
                      onChange={(e) => handleInputChange('status', e.target.value)}
                      className="bg-gray-700 text-white px-2 py-1 rounded"
                    >
                      <option value="PENDING">PENDING</option>
                      <option value="LANJUT">LANJUT</option>
                      <option value="SELESAI">SELESAI</option>
                    </select>
                  ) : (
                    <StatusBadge status={item.status} />
                  )}
                </td>
                <td className="p-4 text-gray-100">{formatDate(item.created_at)}</td>
                <td className="p-4">
                  {editingId === item.id_siswa ? (
                    <div className="flex space-x-2">
                      <button 
                        onClick={saveEdit}
                        className="text-green-400 hover:text-green-300"
                      >
                        <Save size={16} />
                      </button>
                      <button 
                        onClick={cancelEdit}
                        className="text-red-400 hover:text-red-300"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ) : (
                    <button 
                      onClick={() => startEdit(item)}
                      className="text-blue-400 hover:text-blue-300"
                    >
                      <Edit size={16} />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  const KunjunganSmkTable = () => {
    const data = getFilteredKunjunganSmk();
    
    return (
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="text-left p-4 text-gray-300">ID</th>
              <th className="text-left p-4 text-gray-300">Platform</th>
              <th className="text-left p-4 text-gray-300">Uraian Kegiatan</th>
              <th className="text-left p-4 text-gray-300">Diterima Oleh</th>
              <th className="text-left p-4 text-gray-300">Tanggal Kunjungan</th>
              <th className="text-left p-4 text-gray-300">Catatan</th>
              <th className="text-left p-4 text-gray-300">Status</th>
              <th className="text-left p-4 text-gray-300">Tanggal Dibuat</th>
              <th className="text-left p-4 text-gray-300">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item.id_kunjungan} className="border-b border-gray-700 hover:bg-gray-800">
                <td className="p-4 text-gray-100">{item.id_kunjungan}</td>
                <td className="p-4">
                  {editingId === item.id_kunjungan ? (
                    <input 
                      value={editData.platform} 
                      onChange={(e) => handleInputChange('platform', e.target.value)}
                      className="bg-gray-700 text-white px-2 py-1 rounded w-full"
                    />
                  ) : (
                    <span className="text-gray-100">{item.platform}</span>
                  )}
                </td>
                <td className="p-4">
                  {editingId === item.id_kunjungan ? (
                    <select 
                      value={editData.uraian_kegiatan} 
                      onChange={(e) => handleInputChange('uraian_kegiatan', e.target.value)}
                      className="bg-gray-700 text-white px-2 py-1 rounded"
                    >
                      <option value="KERJASAMA">KERJASAMA</option>
                      <option value="KUNJUNGAN">KUNJUNGAN</option>
                      <option value="SOSIALISASI">SOSIALISASI</option>
                      <option value="EVENT">EVENT</option>
                      <option value="WORKSHOP">WORKSHOP</option>
                    </select>
                  ) : (
                    <span className="text-gray-100">{item.uraian_kegiatan}</span>
                  )}
                </td>
                <td className="p-4">
                  {editingId === item.id_kunjungan ? (
                    <input 
                      value={editData.diterima_oleh} 
                      onChange={(e) => handleInputChange('diterima_oleh', e.target.value)}
                      className="bg-gray-700 text-white px-2 py-1 rounded w-full"
                    />
                  ) : (
                    <span className="text-gray-100">{item.diterima_oleh}</span>
                  )}
                </td>
                <td className="p-4 text-gray-100">{formatDate(item.tanggal_kunjungan)}</td>
                <td className="p-4">
                  {editingId === item.id_kunjungan ? (
                    <textarea 
                      value={editData.catatan_lanjutan || ''} 
                      onChange={(e) => handleInputChange('catatan_lanjutan', e.target.value)}
                      className="bg-gray-700 text-white px-2 py-1 rounded w-full resize-none"
                      rows="2"
                    />
                  ) : (
                    <span className="text-gray-100">{item.catatan_lanjutan || '-'}</span>
                  )}
                </td>
                <td className="p-4">
                  {editingId === item.id_kunjungan ? (
                    <select 
                      value={editData.status} 
                      onChange={(e) => handleInputChange('status', e.target.value)}
                      className="bg-gray-700 text-white px-2 py-1 rounded"
                    >
                      <option value="PENDING">PENDING</option>
                      <option value="LANJUT">LANJUT</option>
                      <option value="SELESAI">SELESAI</option>
                    </select>
                  ) : (
                    <StatusBadge status={item.status} />
                  )}
                </td>
                <td className="p-4 text-gray-100">{formatDate(item.created_at)}</td>
                <td className="p-4">
                  {editingId === item.id_kunjungan ? (
                    <div className="flex space-x-2">
                      <button 
                        onClick={saveEdit}
                        className="text-green-400 hover:text-green-300"
                      >
                        <Save size={16} />
                      </button>
                      <button 
                        onClick={cancelEdit}
                        className="text-red-400 hover:text-red-300"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ) : (
                    <button 
                      onClick={() => startEdit(item)}
                      className="text-blue-400 hover:text-blue-300"
                    >
                      <Edit size={16} />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  const KunjunganGabunganTable = () => {
    const data = getFilteredKunjunganGabungan();
    
    return (
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="text-left p-4 text-gray-300">ID</th>
              <th className="text-left p-4 text-gray-300">Uraian Kegiatan</th>
              <th className="text-left p-4 text-gray-300">Diterima Oleh</th>
              <th className="text-left p-4 text-gray-300">Tanggal Kunjungan</th>
              <th className="text-left p-4 text-gray-300">Asal Sekolah</th>
              <th className="text-left p-4 text-gray-300">Tujuan Sekolah</th>
              <th className="text-left p-4 text-gray-300">Catatan</th>
              <th className="text-left p-4 text-gray-300">Status</th>
              <th className="text-left p-4 text-gray-300">Tanggal Dibuat</th>
              <th className="text-left p-4 text-gray-300">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item.id_gabungan} className="border-b border-gray-700 hover:bg-gray-800">
                <td className="p-4 text-gray-100">{item.id_gabungan}</td>
                <td className="p-4">
                  {editingId === item.id_gabungan ? (
                    <select 
                      value={editData.uraian_kegiatan} 
                      onChange={(e) => handleInputChange('uraian_kegiatan', e.target.value)}
                      className="bg-gray-700 text-white px-2 py-1 rounded"
                    >
                      <option value="KERJASAMA">KERJASAMA</option>
                      <option value="KUNJUNGAN">KUNJUNGAN</option>
                      <option value="SOSIALISASI">SOSIALISASI</option>
                      <option value="EVENT">EVENT</option>
                      <option value="WORKSHOP">WORKSHOP</option>
                    </select>
                  ) : (
                    <span className="text-gray-100">{item.uraian_kegiatan}</span>
                  )}
                </td>
                <td className="p-4">
                  {editingId === item.id_gabungan ? (
                    <input 
                      value={editData.diterima_oleh} 
                      onChange={(e) => handleInputChange('diterima_oleh', e.target.value)}
                      className="bg-gray-700 text-white px-2 py-1 rounded w-full"
                    />
                  ) : (
                    <span className="text-gray-100">{item.diterima_oleh}</span>
                  )}
                </td>
                <td className="p-4 text-gray-100">{formatDate(item.tanggal_kunjungan)}</td>
                <td className="p-4">
                  {editingId === item.id_gabungan ? (
                    <input 
                      value={editData.asal_sekolah} 
                      onChange={(e) => handleInputChange('asal_sekolah', e.target.value)}
                      className="bg-gray-700 text-white px-2 py-1 rounded w-full"
                    />
                  ) : (
                    <span className="text-gray-100">{item.asal_sekolah}</span>
                  )}
                </td>
                <td className="p-4">
                  {editingId === item.id_gabungan ? (
                    <select 
                      value={editData.tujuan_sekolah} 
                      onChange={(e) => handleInputChange('tujuan_sekolah', e.target.value)}
                      className="bg-gray-700 text-white px-2 py-1 rounded"
                    >
                      <option value="SMP">SMP</option>
                      <option value="SMA">SMA</option>
                      <option value="SMK">SMK</option>
                    </select>
                  ) : (
                    <span className="text-gray-100">{item.tujuan_sekolah}</span>
                  )}
                </td>
                <td className="p-4">
                  {editingId === item.id_gabungan ? (
                    <textarea 
                      value={editData.catatan_lanjutan || ''} 
                      onChange={(e) => handleInputChange('catatan_lanjutan', e.target.value)}
                      className="bg-gray-700 text-white px-2 py-1 rounded w-full resize-none"
                      rows="2"
                    />
                  ) : (
                    <span className="text-gray-100">{item.catatan_lanjutan || '-'}</span>
                  )}
                </td>
                <td className="p-4">
                  {editingId === item.id_gabungan ? (
                    <select 
                      value={editData.status} 
                      onChange={(e) => handleInputChange('status', e.target.value)}
                      className="bg-gray-700 text-white px-2 py-1 rounded"
                    >
                      <option value="PENDING">PENDING</option>
                      <option value="LANJUT">LANJUT</option>
                      <option value="SELESAI">SELESAI</option>
                    </select>
                  ) : (
                    <StatusBadge status={item.status} />
                  )}
                </td>
                <td className="p-4 text-gray-100">{formatDate(item.created_at)}</td>
                <td className="p-4">
                  {editingId === item.id_gabungan ? (
                    <div className="flex space-x-2">
                      <button 
                        onClick={saveEdit}
                        className="text-green-400 hover:text-green-300"
                      >
                        <Save size={16} />
                      </button>
                      <button 
                        onClick={cancelEdit}
                        className="text-red-400 hover:text-red-300"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ) : (
                    <button 
                      onClick={() => startEdit(item)}
                      className="text-blue-400 hover:text-blue-300"
                    >
                      <Edit size={16} />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700 p-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-white">Dashboard Kunjungan Sekolah</h1>
            <p className="text-gray-400 mt-2">Sistem Manajemen Data Siswa dan Kunjungan</p>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={exportToExcel}
              className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
            >
              <Download size={20} />
              <span>Export Excel</span>
            </button>
            
            <Link href="/tambah_data" className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
              <span>Tambah Data</span>
            </Link>

          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="p-6 grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-6 rounded-xl shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm font-medium">Total Siswa</p>
              <p className="text-3xl font-bold text-white">{stats.totalSiswa}</p>
            </div>
            <Users className="text-blue-200" size={32} />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-purple-600 to-purple-800 p-6 rounded-xl shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm font-medium">Total Kunjungan</p>
              <p className="text-3xl font-bold text-white">{stats.totalKunjungan}</p>
            </div>
            <School className="text-purple-200" size={32} />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-yellow-600 to-orange-600 p-6 rounded-xl shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-100 text-sm font-medium">Pending</p>
              <p className="text-3xl font-bold text-white">{stats.pendingCount}</p>
            </div>
            <CalendarDays className="text-yellow-200" size={32} />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-6 rounded-xl shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm font-medium">Selesai</p>
              <p className="text-3xl font-bold text-white">{stats.selesaiCount}</p>
            </div>
            <BarChart3 className="text-green-200" size={32} />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="px-6 mb-6">
        <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex items-center space-x-2">
              <Filter size={20} className="text-gray-400" />
              <span className="text-gray-300 font-medium">Filter:</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <label className="text-gray-300 text-sm">Dari:</label>
              <input
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="bg-gray-700 text-white px-3 py-2 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
              />
            </div>
            
            <div className="flex items-center space-x-2">
              <label className="text-gray-300 text-sm">Sampai:</label>
              <input
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className="bg-gray-700 text-white px-3 py-2 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
              />
            </div>
            
            <div className="flex items-center space-x-2">
              <Search size={18} className="text-gray-400" />
              <input
                type="text"
                placeholder="Cari data..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-gray-700 text-white px-3 py-2 rounded border border-gray-600 focus:border-blue-500 focus:outline-none w-64"
              />
            </div>
            
            <button
              onClick={() => {
                setDateFrom('');
                setDateTo('');
                setSearchTerm('');
              }}
              className="bg-gray-600 hover:bg-gray-500 px-3 py-2 rounded text-sm transition-colors"
            >
              Reset Filter
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-6 mb-6">
        <div className="border-b border-gray-700">
          <nav className="flex space-x-8">
            <button
              onClick={() => setActiveTab('siswa')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'siswa'
                  ? 'border-blue-500 text-blue-400'
                  : 'border-transparent text-gray-400 hover:text-gray-300'
              }`}
            >
              Data Siswa SMK
            </button>
            <button
              onClick={() => setActiveTab('kunjungan-smk')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'kunjungan-smk'
                  ? 'border-blue-500 text-blue-400'
                  : 'border-transparent text-gray-400 hover:text-gray-300'
              }`}
            >
              Kunjungan SMK
            </button>
            <button
              onClick={() => setActiveTab('kunjungan-gabungan')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'kunjungan-gabungan'
                  ? 'border-blue-500 text-blue-400'
                  : 'border-transparent text-gray-400 hover:text-gray-300'
              }`}
            >
              Kunjungan Gabungan
            </button>
          </nav>
        </div>
      </div>

      {/* Table Content */}
      <div className="px-6 pb-6">
        <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
          <div className="p-4 border-b border-gray-700">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-white">
                {activeTab === 'siswa' && 'Data Siswa'}
                {activeTab === 'kunjungan-smk' && 'Data Kunjungan SMK'}
                {activeTab === 'kunjungan-gabungan' && 'Data Kunjungan Gabungan'}
              </h2>
              <div className="text-sm text-gray-400">
                Total: {
                  activeTab === 'siswa' ? getFilteredSiswa().length :
                  activeTab === 'kunjungan-smk' ? getFilteredKunjunganSmk().length :
                  getFilteredKunjunganGabungan().length
                } data
              </div>
            </div>
          </div>
          
          {activeTab === 'siswa' && <SiswaTable />}
          {activeTab === 'kunjungan-smk' && <KunjunganSmkTable />}
          {activeTab === 'kunjungan-gabungan' && <KunjunganGabunganTable />}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;