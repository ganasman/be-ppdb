// Fixed page.tsx - Optimized to prevent input focus loss
"use client";

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter } from "next/navigation";
import { CalendarDays, Users, School, BarChart3, Download, Edit, Save, X, Filter, Search, Trash2, ExternalLink } from 'lucide-react';
import Link from 'next/link';

// Type Definitions
type Status = 'PENDING' | 'LANJUT' | 'SELESAI';
type UraianSiswa = 'PENDAFTARAN' | 'KUNJUNGAN' | 'MUTASI';
type UraianKunjungan = 'KERJASAMA' | 'KUNJUNGAN' | 'SOSIALISASI' | 'EVENT' | 'WORKSHOP';

interface StatusBadgeProps {
  status: Status;
}

interface SiswaData {
  id_siswa: number;
  uraian_kegiatan: UraianSiswa;
  nama_siswa: string;
  asal_sekolah: string;
  no_whatsapp: string;
  catatan_lanjutan?: string;
  status: Status;
  created_at: string;
}

interface KunjunganSmkData {
  id_kunjungan: number;
  platform: string;
  uraian_kegiatan: UraianKunjungan;
  diterima_oleh: string;
  tanggal_kunjungan: string;
  catatan_lanjutan?: string;
  status: Status;
  created_at: string;
}

interface DeleteConfirmData {
  id: number;
  type: string;
  name: string;
}

interface SiswaTableProps {
  data: SiswaData[];
  editingId: number | null;
  editData: Partial<SiswaData>;
  onStartEdit: (item: SiswaData) => void;
  onSaveEdit: () => void;
  onCancelEdit: () => void;
  onInputChange: (field: string, value: string) => void;
  onConfirmDelete: (id: number, type: string, name: string) => void;
  formatDate: (date: string) => string;
  getItemId: (item: SiswaData) => number;
}

interface SiswaTableRowProps {
  item: SiswaData;
  itemId: number;
  isEditing: boolean;
  editData: Partial<SiswaData>;
  onStartEdit: (item: SiswaData) => void;
  onSaveEdit: () => void;
  onCancelEdit: () => void;
  onInputChange: (field: string, value: string) => void;
  onConfirmDelete: (id: number, type: string, name: string) => void;
  formatDate: (date: string) => string;
}

interface KunjunganSmkTableProps {
  data: KunjunganSmkData[];
  editingId: number | null;
  editData: Partial<KunjunganSmkData>;
  onStartEdit: (item: KunjunganSmkData) => void;
  onSaveEdit: () => void;
  onCancelEdit: () => void;
  onInputChange: (field: string, value: string) => void;
  onConfirmDelete: (id: number, type: string, name: string) => void;
  formatDate: (date: string) => string;
  getItemId: (item: KunjunganSmkData) => number;
}

interface KunjunganSmkTableRowProps {
  item: KunjunganSmkData;
  itemId: number;
  isEditing: boolean;
  editData: Partial<KunjunganSmkData>;
  onStartEdit: (item: KunjunganSmkData) => void;
  onSaveEdit: () => void;
  onCancelEdit: () => void;
  onInputChange: (field: string, value: string) => void;
  onConfirmDelete: (id: number, type: string, name: string) => void;
  formatDate: (date: string) => string;
}

interface DeleteConfirmModalProps {
  deleteConfirm: DeleteConfirmData | null;
  onConfirm: (id: number, type: string) => void;
  onCancel: () => void;
}

// Status Badge Component - Moved outside to prevent re-creation
const StatusBadge = React.memo(({ status }: StatusBadgeProps) => {
  const getStatusColor = (status: Status): string => {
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
});

StatusBadge.displayName = 'StatusBadge';

// Siswa Table Component - Moved outside and memoized
const SiswaTable = React.memo(({ 
  data, 
  editingId, 
  editData, 
  onStartEdit, 
  onSaveEdit, 
  onCancelEdit, 
  onInputChange, 
  onConfirmDelete,
  formatDate,
  getItemId 
}: SiswaTableProps) => {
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
          {data.map((item) => {
            const itemId = getItemId(item);
            const isEditing = editingId === itemId;
            
            return (
              <SiswaTableRow
                key={itemId}
                item={item}
                itemId={itemId}
                isEditing={isEditing}
                editData={editData}
                onStartEdit={onStartEdit}
                onSaveEdit={onSaveEdit}
                onCancelEdit={onCancelEdit}
                onInputChange={onInputChange}
                onConfirmDelete={onConfirmDelete}
                formatDate={formatDate}
              />
            );
          })}
        </tbody>
      </table>
    </div>
  );
});

SiswaTable.displayName = 'SiswaTable';

// Individual Table Row Component - Memoized to prevent unnecessary re-renders
const SiswaTableRow = React.memo(({ 
  item, 
  itemId, 
  isEditing, 
  editData, 
  onStartEdit, 
  onSaveEdit, 
  onCancelEdit, 
  onInputChange, 
  onConfirmDelete, 
  formatDate 
}: SiswaTableRowProps) => {
  const handleStartEdit = useCallback(() => onStartEdit(item), [onStartEdit, item]);
  const handleConfirmDelete = useCallback(() => onConfirmDelete(itemId, 'siswa', item.nama_siswa), [onConfirmDelete, itemId, item.nama_siswa]);

  return (
    <tr className="border-b border-gray-700 hover:bg-gray-800">
      <td className="p-4 text-gray-100">{itemId}</td>
      <td className="p-4">
        {isEditing ? (
          <select 
            value={editData.uraian_kegiatan || ''} 
            onChange={(e) => onInputChange('uraian_kegiatan', e.target.value)}
            className="bg-gray-700 text-white px-2 py-1 rounded w-full"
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
        {isEditing ? (
          <input 
            value={editData.nama_siswa || ''} 
            onChange={(e) => onInputChange('nama_siswa', e.target.value)}
            className="bg-gray-700 text-white px-2 py-1 rounded w-full"
          />
        ) : (
          <span className="text-gray-100">{item.nama_siswa}</span>
        )}
      </td>
      <td className="p-4">
        {isEditing ? (
          <input 
            value={editData.asal_sekolah || ''} 
            onChange={(e) => onInputChange('asal_sekolah', e.target.value)}
            className="bg-gray-700 text-white px-2 py-1 rounded w-full"
          />
        ) : (
          <span className="text-gray-100">{item.asal_sekolah}</span>
        )}
      </td>
      <td className="p-4">
        {isEditing ? (
          <input 
            value={editData.no_whatsapp || ''} 
            onChange={(e) => onInputChange('no_whatsapp', e.target.value)}
            className="bg-gray-700 text-white px-2 py-1 rounded w-full"
          />
        ) : (
          <span className="text-gray-100">{item.no_whatsapp}</span>
        )}
      </td>
      <td className="p-4">
        {isEditing ? (
          <textarea 
            value={editData.catatan_lanjutan || ''} 
            onChange={(e) => onInputChange('catatan_lanjutan', e.target.value)}
            className="bg-gray-700 text-white px-2 py-1 rounded w-full resize-none"
          />
        ) : (
          <span className="text-gray-100">{item.catatan_lanjutan || '-'}</span>
        )}
      </td>
      <td className="p-4">
        {isEditing ? (
          <select 
            value={editData.status || ''} 
            onChange={(e) => onInputChange('status', e.target.value)}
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
        {isEditing ? (
          <div className="flex items-center space-x-3">
            <button 
              onClick={onSaveEdit}
              className="p-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
              title="Simpan"
            >
              <Save size={16} />
            </button>
            <button 
              onClick={onCancelEdit}
              className="p-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors"
              title="Batal"
            >
              <X size={16} />
            </button>
          </div>
        ) : (
          <div className="flex items-center space-x-3">
            <button 
              onClick={handleStartEdit}
              className="p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
              title="Edit"
            >
              <Edit size={16} />
            </button>
            <button 
              onClick={handleConfirmDelete}
              className="p-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
              title="Hapus"
            >
              <Trash2 size={16} />
            </button>
          </div>
        )}
      </td>
    </tr>
  );
});

SiswaTableRow.displayName = 'SiswaTableRow';

// Kunjungan SMK Table Component - Moved outside and memoized
const KunjunganSmkTable = React.memo(({ 
  data, 
  editingId, 
  editData, 
  onStartEdit, 
  onSaveEdit, 
  onCancelEdit, 
  onInputChange, 
  onConfirmDelete,
  formatDate,
  getItemId 
}: KunjunganSmkTableProps) => {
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
          {data.map((item) => {
            const itemId = getItemId(item);
            const isEditing = editingId === itemId;
            
            return (
              <KunjunganSmkTableRow
                key={itemId}
                item={item}
                itemId={itemId}
                isEditing={isEditing}
                editData={editData}
                onStartEdit={onStartEdit}
                onSaveEdit={onSaveEdit}
                onCancelEdit={onCancelEdit}
                onInputChange={onInputChange}
                onConfirmDelete={onConfirmDelete}
                formatDate={formatDate}
              />
            );
          })}
        </tbody>
      </table>
    </div>
  );
});

KunjunganSmkTable.displayName = 'KunjunganSmkTable';

// Individual Kunjungan SMK Table Row Component
const KunjunganSmkTableRow = React.memo(({ 
  item, 
  itemId, 
  isEditing, 
  editData, 
  onStartEdit, 
  onSaveEdit, 
  onCancelEdit, 
  onInputChange, 
  onConfirmDelete, 
  formatDate 
}: KunjunganSmkTableRowProps) => {
  const handleStartEdit = useCallback(() => onStartEdit(item), [onStartEdit, item]);
  const handleConfirmDelete = useCallback(() => onConfirmDelete(itemId, 'kunjungan-smk', item.platform), [onConfirmDelete, itemId, item.platform]);

  return (
    <tr className="border-b border-gray-700 hover:bg-gray-800">
      <td className="p-4 text-gray-100">{itemId}</td>
      <td className="p-4">
        {isEditing ? (
          <input 
            value={editData.platform || ''} 
            onChange={(e) => onInputChange('platform', e.target.value)}
            className="bg-gray-700 text-white px-2 py-1 rounded w-full"
          />
        ) : (
          <span className="text-gray-100">{item.platform}</span>
        )}
      </td>
      <td className="p-4">
        {isEditing ? (
          <select 
            value={editData.uraian_kegiatan || ''} 
            onChange={(e) => onInputChange('uraian_kegiatan', e.target.value)}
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
        {isEditing ? (
          <input 
            value={editData.diterima_oleh || ''} 
            onChange={(e) => onInputChange('diterima_oleh', e.target.value)}
            className="bg-gray-700 text-white px-2 py-1 rounded w-full"
          />
        ) : (
          <span className="text-gray-100">{item.diterima_oleh}</span>
        )}
      </td>
      <td className="p-4 text-gray-100">{formatDate(item.tanggal_kunjungan)}</td>
      <td className="p-4">
        {isEditing ? (
          <textarea 
            value={editData.catatan_lanjutan || ''} 
            onChange={(e) => onInputChange('catatan_lanjutan', e.target.value)}
            className="bg-gray-700 text-white px-2 py-1 rounded w-full resize-none"
            rows={2}
          />
        ) : (
          <span className="text-gray-100">{item.catatan_lanjutan || '-'}</span>
        )}
      </td>
      <td className="p-4">
        {isEditing ? (
          <select 
            value={editData.status || ''} 
            onChange={(e) => onInputChange('status', e.target.value)}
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
        {isEditing ? (
          <div className="flex items-center space-x-3">
            <button 
              onClick={onSaveEdit}
              className="p-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
              title="Simpan"
            >
              <Save size={16} />
            </button>
            <button 
              onClick={onCancelEdit}
              className="p-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors"
              title="Batal"
            >
              <X size={16} />
            </button>
          </div>
        ) : (
          <div className="flex items-center space-x-3">
            <button 
              onClick={handleStartEdit}
              className="p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
              title="Edit"
            >
              <Edit size={16} />
            </button>
            <button 
              onClick={handleConfirmDelete}
              className="p-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
              title="Hapus"
            >
              <Trash2 size={16} />
            </button>
          </div>
        )}
      </td>
    </tr>
  );
});

KunjunganSmkTableRow.displayName = 'KunjunganSmkTableRow';

// Delete Confirmation Modal - Memoized
const DeleteConfirmModal = React.memo(({ deleteConfirm, onConfirm, onCancel }: DeleteConfirmModalProps) => {
  if (!deleteConfirm) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 max-w-md w-full mx-4">
        <h3 className="text-lg font-semibold text-white mb-4">Konfirmasi Hapus Data</h3>
        <p className="text-gray-300 mb-6">
          Apakah Anda yakin ingin menghapus data "{deleteConfirm.name}"? 
          <br />
          <span className="text-red-400 font-medium">Aksi ini tidak dapat dibatalkan.</span>
        </p>
        <div className="flex justify-end space-x-3">
          <button
            onClick={onCancel}
            className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors"
          >
            Batal
          </button>
          <button
            onClick={() => onConfirm(deleteConfirm.id, deleteConfirm.type)}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
          >
            Hapus
          </button>
        </div>
      </div>
    </div>
  );
});

DeleteConfirmModal.displayName = 'DeleteConfirmModal';

// Main Dashboard Component
const Dashboard = () => {
  const [activeTab, setActiveTab] = useState<'siswa' | 'kunjungan-smk'>('siswa');
  const [dateFrom, setDateFrom] = useState<string>('');
  const [dateTo, setDateTo] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editSiswaData, setEditSiswaData] = useState<Partial<SiswaData>>({});
  const [editKunjunganData, setEditKunjunganData] = useState<Partial<KunjunganSmkData>>({});
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<DeleteConfirmData | null>(null);
  const router = useRouter();

  // State for database data
  const [siswaData, setSiswaData] = useState<SiswaData[]>([]);
  const [kunjunganSmkData, setKunjunganSmkData] = useState<KunjunganSmkData[]>([]);

  // Fetch data from API
  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const [siswaResponse, kunjunganSmkResponse] = await Promise.all([
        fetch('/api/siswa'),
        fetch('/api/kunjungan-smk'),
      ]);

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

      const [siswaResult, kunjunganSmkResult] = await Promise.all([
        siswaResponse.json(),
        kunjunganSmkResponse.json()
      ]);

      console.log('API Results:', {
        siswa: siswaResult,
        kunjunganSmk: kunjunganSmkResult,
      });

      setSiswaData(siswaResult.data || siswaResult || []);
      setKunjunganSmkData(kunjunganSmkResult.data || kunjunganSmkResult || []);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      setError(errorMessage);
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Memoized stats calculation
  const stats = useMemo(() => ({
    totalSiswa: siswaData.length,
    pendingCount: [...siswaData, ...kunjunganSmkData].filter(item => item.status === 'PENDING').length,
    selesaiCount: [...siswaData, ...kunjunganSmkData].filter(item => item.status === 'SELESAI').length,
    totalKunjungan: kunjunganSmkData.length
  }), [siswaData, kunjunganSmkData]);

  // Memoized filter functions
  const filterByDate = useCallback((data: (SiswaData | KunjunganSmkData)[]) => {
    if (!dateFrom && !dateTo) return data;
    
    return data.filter(item => {
      const itemDate = new Date(item.created_at);
      const fromDate = dateFrom ? new Date(dateFrom) : new Date('1900-01-01');
      const toDate = dateTo ? new Date(dateTo + 'T23:59:59') : new Date('2099-12-31');
      
      return itemDate >= fromDate && itemDate <= toDate;
    });
  }, [dateFrom, dateTo]);

  const filterBySearch = useCallback((data: any[], searchFields: string[]) => {
    if (!searchTerm) return data;
    
    return data.filter(item =>
      searchFields.some(field =>
        item[field]?.toString().toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  }, [searchTerm]);

  // Memoized filtered data
  const filteredSiswa = useMemo(() => {
    let filtered = filterByDate(siswaData);
    return filterBySearch(filtered, ['nama_siswa', 'asal_sekolah', 'uraian_kegiatan', 'status']);
  }, [siswaData, filterByDate, filterBySearch]);

  const filteredKunjunganSmk = useMemo(() => {
    let filtered = filterByDate(kunjunganSmkData);
    return filterBySearch(filtered, ['platform', 'uraian_kegiatan', 'diterima_oleh', 'status']);
  }, [kunjunganSmkData, filterByDate, filterBySearch]);

  // Helper function to get the correct ID field based on active tab
  const getItemId = useCallback((item: SiswaData | KunjunganSmkData): number => {
    if ('id_siswa' in item) {
      return item.id_siswa;
    } else if ('id_kunjungan' in item) {
      return item.id_kunjungan;
    }
    return 0;
  }, []);

  // Format date for display
  const formatDate = useCallback((dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }, []);

  // Edit functions - All memoized with useCallback
  const startEdit = useCallback((item: SiswaData | KunjunganSmkData) => {
    const itemId = getItemId(item);
    setEditingId(itemId);
    
    if (activeTab === 'siswa') {
      setEditSiswaData({...item as SiswaData});
    } else if (activeTab === 'kunjungan-smk') {
      setEditKunjunganData({...item as KunjunganSmkData});
    }
  }, [getItemId, activeTab]);

  const cancelEdit = useCallback(() => {
    setEditingId(null);
    setEditSiswaData({});
    setEditKunjunganData({});
  }, []);

  const handleInputChange = useCallback((field: string, value: string) => {
    if (activeTab === 'siswa') {
      setEditSiswaData(prev => ({
        ...prev,
        [field]: value
      }));
    } else if (activeTab === 'kunjungan-smk') {
      setEditKunjunganData(prev => ({
        ...prev,
        [field]: value
      }));
    }
  }, [activeTab]);

  const saveEdit = useCallback(async () => {
    try {
      let endpoint = '';
      let id = editingId;
      let dataToSend: any = {};
      
      switch(activeTab) {
        case 'siswa':
          endpoint = '/api/siswa';
          dataToSend = { ...editSiswaData };
          break;
        case 'kunjungan-smk':
          endpoint = '/api/kunjungan-smk';
          dataToSend = { ...editKunjunganData };
          break;
      }

      const response = await fetch(`${endpoint}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(dataToSend),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error('Update failed:', errorData);
        throw new Error(errorData.error || 'Failed to update data');
      }

      await fetchData();
      setEditingId(null);
      setEditSiswaData({});
      setEditKunjunganData({});
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      console.error('Error updating data:', err);
      alert(`Gagal memperbarui data: ${errorMessage}`);
    }
  }, [editingId, editSiswaData, editKunjunganData, activeTab, fetchData]);

  // Delete functions
  const deleteData = useCallback(async (id: number, type: string) => {
    try {
      let endpoint = '';
      
      switch(type) {
        case 'siswa':
          endpoint = `/api/siswa/${id}`;
          break;
        case 'kunjungan-smk':
          endpoint = `/api/kunjungan-smk/${id}`;
          break;
      }

      const response = await fetch(endpoint, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete data');
      }

      await fetchData();
      setDeleteConfirm(null);
      alert('Data berhasil dihapus!');
    } catch (err) {
      console.error('Error deleting data:', err);
      alert('Gagal menghapus data. Silakan coba lagi.');
    }
  }, [fetchData]);

  const confirmDelete = useCallback((id: number, type: string, name: string) => {
    setDeleteConfirm({ id, type, name });
  }, []);

  const cancelDelete = useCallback(() => {
    setDeleteConfirm(null);
  }, []);

  // Export to Excel functionality with proper column structure
  const exportToExcel = useCallback(() => {
    let dataToExport: any[] = [];
    let filename = '';
    let headers: string[] = [];
    
    switch(activeTab) {
      case 'siswa':
        dataToExport = filteredSiswa;
        filename = 'Data_Siswa';
        headers = [
          'ID',
          'Uraian Kegiatan',
          'Nama Siswa',
          'Asal Sekolah',
          'WhatsApp',
          'Catatan',
          'Status',
          'Tanggal Dibuat'
        ];
        break;
      case 'kunjungan-smk':
        dataToExport = filteredKunjunganSmk;
        filename = 'Data_Kunjungan_SMK';
        headers = [
          'ID',
          'Platform',
          'Uraian Kegiatan',
          'Diterima Oleh',
          'Tanggal Kunjungan',
          'Catatan',
          'Status',
          'Tanggal Dibuat'
        ];
        break;
    }

    if (dataToExport.length === 0) {
      alert('Tidak ada data untuk diekspor');
      return;
    }

    // GUNAKAN TITIK KOMA SEBAGAI DELIMITER (untuk Excel Indonesia)
    const delimiter = ';';
    const csvRows: string[] = [];
    
    // Add headers
    csvRows.push(headers.join(delimiter));
    
    // Add data rows
    dataToExport.forEach(item => {
      const row: string[] = [];
      
      if (activeTab === 'siswa' && 'id_siswa' in item) {
        row.push(String(item.id_siswa || ''));
        row.push(String(item.uraian_kegiatan || ''));
        row.push(String(item.nama_siswa || ''));
        row.push(String(item.asal_sekolah || ''));
        row.push(String(item.no_whatsapp || ''));
        row.push(String(item.catatan_lanjutan || ''));
        row.push(String(item.status || ''));
        row.push(formatDate(item.created_at) || '');
      } else if (activeTab === 'kunjungan-smk' && 'id_kunjungan' in item) {
        row.push(String(item.id_kunjungan || ''));
        row.push(String(item.platform || ''));
        row.push(String(item.uraian_kegiatan || ''));
        row.push(String(item.diterima_oleh || ''));
        row.push(formatDate(item.tanggal_kunjungan) || '');
        row.push(String(item.catatan_lanjutan || ''));
        row.push(String(item.status || ''));
        row.push(formatDate(item.created_at) || '');
      }
      
      // Escape delimiter, quotes, and newlines
      const escapedRow = row.map(field => {
        const str = String(field);
        // Ganti delimiter atau karakter khusus dengan escape
        if (str.includes(delimiter) || str.includes('"') || str.includes('\n')) {
          return `"${str.replace(/"/g, '""')}"`;
        }
        return str;
      });
      
      csvRows.push(escapedRow.join(delimiter));
    });

    const csvContent = csvRows.join('\n');
    
    // Add BOM untuk UTF-8 encoding yang proper
    const BOM = '\uFEFF';
    const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' });
    
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [activeTab, filteredSiswa, filteredKunjunganSmk, formatDate]);

  // Reset filter function
  const resetFilters = useCallback(() => {
    setDateFrom('');
    setDateTo('');
    setSearchTerm('');
  }, []);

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

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <DeleteConfirmModal 
        deleteConfirm={deleteConfirm}
        onConfirm={deleteData}
        onCancel={cancelDelete}
      />

      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700 p-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-white">Dashboard Kunjungan Sekolah</h1>
            <p className="text-gray-400 mt-2">Sistem Manajemen Data Siswa dan Kunjungan</p>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/dana-investasi" className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
              <span>Dana Investasi</span>
            </Link>
            <a
              href="https://docs.google.com/spreadsheets/d/1GJnHLYgdjyc4Vj7bgUqQ7DOwDrj3bFcxuWn72bt9s6E/edit?pli=1&gid=271178149#gid=271178149"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-700 px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
            >
              <ExternalLink size={20} />
              <span>Sheet Kunjungan Gabungan</span>
            </a>
            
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
              onClick={resetFilters}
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
              </h2>
              <div className="text-sm text-gray-400">
                Total: {
                  activeTab === 'siswa' ? filteredSiswa.length :
                  filteredKunjunganSmk.length 
                } data
              </div>
            </div>
          </div>
          
          {activeTab === 'siswa' && (
            <SiswaTable 
              data={filteredSiswa}
              editingId={editingId}
              editData={editSiswaData}
              onStartEdit={startEdit}
              onSaveEdit={saveEdit}
              onCancelEdit={cancelEdit}
              onInputChange={handleInputChange}
              onConfirmDelete={confirmDelete}
              formatDate={formatDate}
              getItemId={getItemId}
            />
          )}
          
          {activeTab === 'kunjungan-smk' && (
            <KunjunganSmkTable 
              data={filteredKunjunganSmk}
              editingId={editingId}
              editData={editKunjunganData}
              onStartEdit={startEdit}
              onSaveEdit={saveEdit}
              onCancelEdit={cancelEdit}
              onInputChange={handleInputChange}
              onConfirmDelete={confirmDelete}
              formatDate={formatDate}
              getItemId={getItemId}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;