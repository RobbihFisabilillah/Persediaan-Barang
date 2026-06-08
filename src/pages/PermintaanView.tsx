/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  FileText, Plus, Search, Calendar, CheckCircle2, 
  XSquare, Clock, X, AlertCircle, Sparkles
} from 'lucide-react';
import { 
  Barang, InstalasiKerja, PermintaanBarang, User 
} from '../types';

interface PermintaanViewProps {
  barangs: Barang[];
  instalasis: InstalasiKerja[];
  permintaans: PermintaanBarang[];
  currentUser: User;
  onAddPermintaan: (p: Omit<PermintaanBarang, 'id' | 'jumlahDisetujui' | 'status'>) => void;
  onSelectRequestForVerifikasi: (id: string) => void;
}

export default function PermintaanView({
  barangs,
  instalasis,
  permintaans,
  currentUser,
  onAddPermintaan,
  onSelectRequestForVerifikasi
}: PermintaanViewProps) {

  const [showAddForm, setShowAddForm] = useState(false);
  const [newReq, setNewReq] = useState({
    noNotaDinas: '',
    tanggal: new Date().toISOString().split('T')[0],
    instalasiId: currentUser.instalasi ? instalasis.find(i => i.kode === currentUser.instalasi)?.id || instalasis[0]?.id : instalasis[0]?.id || '',
    barangId: barangs[0]?.id || '',
    jumlahDiminta: 5
  });

  const handleReqSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReq.noNotaDinas || !newReq.barangId || newReq.jumlahDiminta <= 0) return;

    onAddPermintaan({
      noNotaDinas: newReq.noNotaDinas,
      tanggal: newReq.tanggal,
      instalasiId: newReq.instalasiId,
      barangId: newReq.barangId,
      jumlahDiminta: newReq.jumlahDiminta
    });

    setShowAddForm(false);
    setNewReq({
      noNotaDinas: '',
      tanggal: new Date().toISOString().split('T')[0],
      instalasiId: currentUser.instalasi ? instalasis.find(i => i.kode === currentUser.instalasi)?.id || instalasis[0]?.id : instalasis[0]?.id || '',
      barangId: barangs[0]?.id || '',
      jumlahDiminta: 5
    });
  };

  const getStatusBadge = (status: 'Menunggu' | 'Disetujui' | 'Ditolak') => {
    switch (status) {
      case 'Disetujui':
        return (
          <span className="inline-flex items-center gap-1.5 text-xs bg-emerald-50 text-emerald-700 font-bold px-2.5 py-1 rounded-full border border-emerald-100">
            <CheckCircle2 className="h-3.5 w-3.5" /> Approved
          </span>
        );
      case 'Ditolak':
        return (
          <span className="inline-flex items-center gap-1.5 text-xs bg-red-50 text-red-700 font-bold px-2.5 py-1 rounded-full border border-red-105">
            <XSquare className="h-3.5 w-3.5" /> Ditolak
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 text-xs bg-amber-50 text-amber-700 font-bold px-2.5 py-1 rounded-full border border-amber-205 animate-pulse">
            <Clock className="h-3.5 w-3.5" /> Evaluasi
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Informative notification */}
      <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl flex items-start gap-3">
        <AlertCircle className="h-5 w-5 text-primary-blue shrink-0 mt-0.5 animate-bounce" />
        <p className="text-xs text-slate-705 leading-relaxed">
          <strong>Alur Kerja Permintaan Barang:</strong> Stasiun kerja menginput Nota Dinas jatah permohonan. Ketika masuk antrean, Penilai Dinas (Admin Keuangan) akan membedah kelayakan sisa kuota <strong>RKKL tahunan</strong> dan status ketersediaan barang di gudang sebelum menerjunkan SPB resmi.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-base font-bold text-slate-800">Daftar Pengajuan Permintaan Inventaris</h2>
            <p className="text-xs text-slate-400">Total terdaftar: {permintaans.length} sirkulasi Nota Dinas.</p>
          </div>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-primary-blue hover:bg-primary-navy text-white text-xs font-bold py-2.5 px-4 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer shadow-xs"
          >
            {showAddForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            {showAddForm ? 'Batal Mengajukan' : 'Ajukan Nota Dinas Baru'}
          </button>
        </div>

        {/* Add Permintaan form */}
        {showAddForm && (
          <form onSubmit={handleReqSubmit} className="p-6 bg-slate-50 border-b border-slate-150 grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">Nomor Surat Nota Dinas <span className="text-red-500">*</span></label>
              <input
                type="text"
                placeholder="Contoh: ND.71/SBNP/NV/VI-2026"
                value={newReq.noNotaDinas}
                onChange={e => setNewReq({...newReq, noNotaDinas: e.target.value.toUpperCase()})}
                className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs focus:ring-1 focus:ring-primary-blue outline-hidden"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">Tanggal Pengajuan Berkas</label>
              <input
                type="date"
                value={newReq.tanggal}
                onChange={e => setNewReq({...newReq, tanggal: e.target.value})}
                className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs focus:ring-1 focus:ring-primary-play"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">Instalasi Pemohon</label>
              {currentUser.role === 'PETUGAS_GUDANG' && currentUser.instalasi ? (
                // Force user's own installation if logged as installer
                <div className="bg-slate-200/60 p-2 border border-slate-300 text-xs rounded-lg select-none text-slate-700 font-bold">
                  {instalasis.find(i => i.kode === currentUser.instalasi)?.nama || currentUser.instalasi}
                </div>
              ) : (
                <select
                  value={newReq.instalasiId}
                  onChange={e => setNewReq({...newReq, instalasiId: e.target.value})}
                  className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs focus:ring-1 focus:ring-primary-blue"
                >
                  {instalasis.map(i => <option key={i.id} value={i.id}>{i.nama}</option>)}
                </select>
              )}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">Suku Cadang / Barang Diminta</label>
              <select
                value={newReq.barangId}
                onChange={e => setNewReq({...newReq, barangId: e.target.value})}
                className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs focus:ring-1 focus:ring-primary-blue"
              >
                {barangs.filter(b => b.statusAktif === 'Aktif').map(b => (
                  <option key={b.id} value={b.id}>{b.namaBarang}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">Kuantitas Permintaan (Volume)</label>
              <input
                type="number"
                min={1}
                value={newReq.jumlahDiminta}
                onChange={e => setNewReq({...newReq, jumlahDiminta: parseInt(e.target.value) || 1})}
                className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs focus:ring-1 focus:ring-primary-blue"
                required
              />
            </div>

            <div className="md:col-span-4 flex justify-end gap-2 pt-2 border-t border-slate-200">
              <button
                type="submit"
                className="px-5 py-2.5 bg-primary-navy text-white text-xs font-bold rounded-lg flex items-center gap-1 cursor-pointer hover:bg-primary-blue transition-all"
              >
                <Sparkles className="h-4 w-4 text-yellow-300" />
                Daftarkan Pengajuan Dinas
              </button>
            </div>
          </form>
        )}

        {/* Table representation */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-[11px] font-sans text-slate-400 uppercase tracking-widest font-bold">
                <th className="p-4 pl-6">Berkas Dinas</th>
                <th className="p-4">Instalasi Pemohon</th>
                <th className="p-4">Barang &amp; Kuantitas</th>
                <th className="p-4">Status &amp; Verifikasi Evaluasi</th>
                <th className="p-4 text-center">Aksi Fungsional</th>
              </tr>
            </thead>
            <tbody>
              {permintaans.map((item) => {
                const barang = barangs.find(b => b.id === item.barangId);
                const inst = instalasis.find(i => i.id === item.instalasiId);
                return (
                  <tr key={item.id} className="border-b border-slate-105 hover:bg-slate-50/40">
                    <td className="p-4 pl-6">
                      <span className="block text-xs font-mono font-bold text-slate-700 leading-tight">
                        {item.noNotaDinas}
                      </span>
                      <span className="block text-[10px] text-slate-400 mt-1 uppercase tracking-wider font-semibold">
                        Diajukan: {item.tanggal}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="text-xs font-bold text-slate-800 block">
                        {inst ? inst.nama.split('(')[0] : 'SBNP'}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="block text-xs font-bold text-slate-800 leading-tight">
                        {barang ? barang.namaBarang : 'Barang Terhapus'}
                      </span>
                      <span className="block text-[10px] text-slate-400 mt-1">
                        Volume Diminta: <strong className="text-slate-700">{item.jumlahDiminta} Unit</strong>
                      </span>
                    </td>
                    <td className="p-4 space-y-1.5">
                      {getStatusBadge(item.status)}
                      {item.status !== 'Menunggu' && (
                        <div className="text-[10px] leading-snug text-slate-500 max-w-[250px] bg-slate-50 p-1.5 rounded border border-slate-150">
                          <strong>Plafon:</strong> {item.jumlahDisetujui} Unit Disetujui.<br />
                          {item.keteranganEvaluasi && <span>{item.keteranganEvaluasi}</span>}
                        </div>
                      )}
                    </td>
                    <td className="p-4 text-center">
                      {item.status === 'Menunggu' && currentUser.role === 'ADMIN' ? (
                        <button
                          onClick={() => onSelectRequestForVerifikasi(item.id)}
                          className="bg-primary-navy hover:bg-primary-blue text-white text-[11px] font-bold py-1.5 px-3 rounded-lg shadow-xs cursor-pointer transition-colors"
                        >
                          Evaluasi &amp; Putuskan
                        </button>
                      ) : (
                        <span className="text-[10px] font-mono text-slate-400 select-none">
                          Sudah Final
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
