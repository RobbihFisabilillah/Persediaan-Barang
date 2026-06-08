/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ArrowDownLeft, ArrowUpRight, Calendar, ClipboardList, Plus, 
  Trash2, X, FileText, Anchor, Building
} from 'lucide-react';
import { 
  Barang, InstalasiKerja, BarangMasuk, BarangKeluar, PemakaianBulanan, SystemConfig 
} from '../types';

interface WarehouseTransactionsViewProps {
  barangs: Barang[];
  instalasis: InstalasiKerja[];
  barangMasuks: BarangMasuk[];
  barangKeluars: BarangKeluar[];
  pemakaianBulanans: PemakaianBulanan[];
  systemConfig: SystemConfig;
  onAddBarangMasuk: (bm: Omit<BarangMasuk, 'id'>) => void;
  onAddBarangKeluar: (bk: Omit<BarangKeluar, 'id'>) => void;
}

export default function WarehouseTransactionsView({
  barangs,
  instalasis,
  barangMasuks,
  barangKeluars,
  pemakaianBulanans,
  systemConfig,
  onAddBarangMasuk,
  onAddBarangKeluar
}: WarehouseTransactionsViewProps) {

  const [activeSubTab, setActiveSubTab] = useState<'masuk' | 'keluar' | 'pemakaian'>('masuk');

  // Forms
  const [showAddMasuk, setShowAddMasuk] = useState(false);
  const [newMasuk, setNewMasuk] = useState({
    tanggal: new Date().toISOString().split('T')[0],
    noDokumen: '',
    barangId: barangs[0]?.id || '',
    jumlah: 1,
    supplier: ''
  });

  const [showAddKeluar, setShowAddKeluar] = useState(false);
  const [newKeluar, setNewKeluar] = useState({
    tanggal: new Date().toISOString().split('T')[0],
    noDokumen: '',
    barangId: barangs[0]?.id || '',
    jumlah: 1,
    instalasiId: instalasis[0]?.id || ''
  });

  const handleMasukSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMasuk.noDokumen || !newMasuk.barangId || newMasuk.jumlah <= 0) return;
    
    onAddBarangMasuk(newMasuk);
    setShowAddMasuk(false);
    setNewMasuk({
      tanggal: new Date().toISOString().split('T')[0],
      noDokumen: '',
      barangId: barangs[0]?.id || '',
      jumlah: 1,
      supplier: ''
    });
  };

  const handleKeluarSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKeluar.noDokumen || !newKeluar.barangId || newKeluar.jumlah <= 0) return;

    onAddBarangKeluar(newKeluar);
    setShowAddKeluar(false);
    setNewKeluar({
      tanggal: new Date().toISOString().split('T')[0],
      noDokumen: '',
      barangId: barangs[0]?.id || '',
      jumlah: 1,
      instalasiId: instalasis[0]?.id || ''
    });
  };

  const formatBulan = (bulanIndex: number) => {
    const namaBulan = [
      'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
      'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];
    return namaBulan[bulanIndex - 1] || 'Umum';
  };

  return (
    <div className="space-y-6">
      {/* Subtab selection header */}
      <div className="bg-white border border-slate-200 rounded-xl p-2 flex flex-wrap gap-1 shadow-xs">
        <button
          onClick={() => setActiveSubTab('masuk')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
            activeSubTab === 'masuk' 
              ? 'bg-primary-navy text-white shadow-sm'
              : 'text-slate-605 text-slate-500 hover:bg-slate-105 hover:text-slate-800'
          }`}
        >
          <ArrowDownLeft className="h-4 w-4" />
          Log Barang Masuk (Suplai)
        </button>
        <button
          onClick={() => setActiveSubTab('keluar')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
            activeSubTab === 'keluar' 
              ? 'bg-primary-navy text-white shadow-sm'
              : 'text-slate-655 text-slate-500 hover:bg-slate-105 hover:text-slate-800'
          }`}
        >
          <ArrowUpRight className="h-4 w-4" />
          Log Barang Keluar (Pengeluaran)
        </button>
        <button
          onClick={() => setActiveSubTab('pemakaian')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
            activeSubTab === 'pemakaian' 
              ? 'bg-primary-navy text-white shadow-sm'
              : 'text-slate-655 text-slate-500 hover:bg-slate-105 hover:text-slate-800'
          }`}
        >
          <ClipboardList className="h-4 w-4" />
          Pencatatan Pemakaian Bulanan
        </button>
      </div>

      {activeSubTab === 'masuk' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden space-y-4">
          <div className="p-5 border-b border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h2 className="text-base font-bold text-slate-800">Penerimaan &amp; Penginputan Barang Masuk</h2>
              <p className="text-xs text-slate-400">
                Pencatatan faktur penyerahan dari pihak penyedia (supplier) untuk menambah stok fisik gudang.
              </p>
            </div>
            <button 
              onClick={() => setShowAddMasuk(!showAddMasuk)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2 px-4 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer shadow-xs"
            >
              {showAddMasuk ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              {showAddMasuk ? 'Batal Input' : 'Input Barang Masuk Baru'}
            </button>
          </div>

          {showAddMasuk && (
            <form onSubmit={handleMasukSubmit} className="p-6 bg-slate-50 border-b border-slate-150 grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Tanggal Dokumen Berkas</label>
                <input 
                  type="date"
                  value={newMasuk.tanggal}
                  onChange={e => setNewMasuk({...newMasuk, tanggal: e.target.value})}
                  className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Nomor Surat/BA Terima <span className="text-red-500">*</span></label>
                <input 
                  type="text"
                  placeholder="Contoh: BA-MASUK/VI-2026"
                  value={newMasuk.noDokumen}
                  onChange={e => setNewMasuk({...newMasuk, noDokumen: e.target.value.toUpperCase()})}
                  className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Pilih Barang</label>
                <select 
                  value={newMasuk.barangId}
                  onChange={e => setNewMasuk({...newMasuk, barangId: e.target.value})}
                  className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs focus:ring-1 focus:ring-primary-blue outline-hidden"
                >
                  {barangs.map(b => <option key={b.id} value={b.id}>{b.namaBarang}</option>)}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Jumlah Kuantitas Masuk</label>
                <input 
                  type="number" 
                  min={1}
                  value={newMasuk.jumlah}
                  onChange={e => setNewMasuk({...newMasuk, jumlah: parseInt(e.target.value) || 1})}
                  className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs focus:ring-1"
                  required
                />
              </div>

              <div className="space-y-1 md:col-span-2">
                <label className="text-xs font-bold text-slate-700 block">Perusahaan Supplier / Pengirim</label>
                <input 
                  type="text"
                  placeholder="Contoh: CV. Samudera Prima Power"
                  value={newMasuk.supplier}
                  onChange={e => setNewMasuk({...newMasuk, supplier: e.target.value})}
                  className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs focus:ring-1"
                />
              </div>

              <div className="md:col-span-4 flex justify-end gap-2 pt-2 border-t border-slate-200">
                <button type="submit" className="px-5 py-1.5 md:py-2 text-xs bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg cursor-pointer shadow-xs">
                  Proses Masuk &amp; Kalibrasi Stok
                </button>
              </div>
            </form>
          )}

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-[11px] font-sans text-slate-400 uppercase tracking-widest font-bold">
                  <th className="p-4 pl-6">Tanggal Terima</th>
                  <th className="p-4">Kode Dokumen Surat</th>
                  <th className="p-4">Nama Barang Suku Cadang</th>
                  <th className="p-4">Penyedia Vendor</th>
                  <th className="p-4 text-right pr-6">Jumlah Masuk</th>
                </tr>
              </thead>
              <tbody>
                {barangMasuks.map(bm => {
                  const barang = barangs.find(b => b.id === bm.barangId);
                  return (
                    <tr key={bm.id} className="border-b border-slate-105 hover:bg-slate-50/40">
                      <td className="p-4 pl-6 font-mono text-xs text-slate-505">{bm.tanggal}</td>
                      <td className="p-4 font-mono text-xs font-bold text-slate-700">{bm.noDokumen}</td>
                      <td className="p-4 text-xs font-bold text-slate-800">{barang ? barang.namaBarang : 'Barang Terhapus'}</td>
                      <td className="p-4 text-xs text-slate-500">{bm.supplier || 'Navigasi Palembang RI'}</td>
                      <td className="p-4 text-right font-mono text-xs font-black text-emerald-600 pr-6">+{bm.jumlah} PCS</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeSubTab === 'keluar' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden space-y-4">
          <div className="p-5 border-b border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h2 className="text-base font-bold text-slate-800">Catatan &amp; Pengeluaran Barang Keluar</h2>
              <p className="text-xs text-slate-400">
                Pencatatan jatah keluar fisik gudang untuk dipasang atau digunakan oleh stasiun kerja.
              </p>
            </div>
            <button 
              onClick={() => setShowAddKeluar(!showAddKeluar)}
              className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-2 px-4 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer shadow-xs"
            >
              {showAddKeluar ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              {showAddKeluar ? 'Batal Input' : 'Input Barang Keluar Baru'}
            </button>
          </div>

          {showAddKeluar && (
            <form onSubmit={handleKeluarSubmit} className="p-6 bg-slate-50 border-b border-slate-150 grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Tanggal Dokumen Berkas</label>
                <input 
                  type="date"
                  value={newKeluar.tanggal}
                  onChange={e => setNewKeluar({...newKeluar, tanggal: e.target.value})}
                  className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Nomor Surat/SPB Keluar <span className="text-red-500">*</span></label>
                <input 
                  type="text"
                  placeholder="Contoh: SPB-KELUAR/VI-2026"
                  value={newKeluar.noDokumen}
                  onChange={e => setNewKeluar({...newKeluar, noDokumen: e.target.value.toUpperCase()})}
                  className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Pilih Barang</label>
                <select 
                  value={newKeluar.barangId}
                  onChange={e => setNewKeluar({...newKeluar, barangId: e.target.value})}
                  className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs focus:ring-1 focus:ring-primary-blue outline-hidden"
                >
                  {barangs.map(b => <option key={b.id} value={b.id}>{b.namaBarang}</option>)}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Instalasi Kerja Penerima</label>
                <select 
                  value={newKeluar.instalasiId}
                  onChange={e => setNewKeluar({...newKeluar, instalasiId: e.target.value})}
                  className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs focus:ring-1 focus:ring-primary-blue outline-hidden"
                >
                  {instalasis.map(i => <option key={i.id} value={i.id}>{i.nama}</option>)}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Kuantitas Keluar</label>
                <input 
                  type="number" 
                  min={1}
                  value={newKeluar.jumlah}
                  onChange={e => setNewKeluar({...newKeluar, jumlah: parseInt(e.target.value) || 1})}
                  className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs focus:ring-1"
                  required
                />
              </div>

              <div className="md:col-span-4 flex justify-end gap-2 pt-2 border-t border-slate-200">
                <button type="submit" className="px-5 py-1.5 md:py-2 text-xs bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg cursor-pointer">
                  Keluarkan &amp; Potong Stok
                </button>
              </div>
            </form>
          )}

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-[11px] font-sans text-slate-400 uppercase tracking-widest font-bold">
                  <th className="p-4 pl-6">Tanggal Keluar</th>
                  <th className="p-4">Dokumen Nota Dinas / SPB</th>
                  <th className="p-4">Suku Cadang Barang</th>
                  <th className="p-4">Instalasi Bidang Kerja</th>
                  <th className="p-4 text-right pr-6">Jumlah Keluar</th>
                </tr>
              </thead>
              <tbody>
                {barangKeluars.map(bk => {
                  const barang = barangs.find(b => b.id === bk.barangId);
                  const inst = instalasis.find(i => i.id === bk.instalasiId);
                  return (
                    <tr key={bk.id} className="border-b border-slate-105 hover:bg-slate-50/40">
                      <td className="p-4 pl-6 font-mono text-xs text-slate-505">{bk.tanggal}</td>
                      <td className="p-4 font-mono text-xs font-bold text-slate-705 text-slate-700">{bk.noDokumen}</td>
                      <td className="p-4 text-xs font-bold text-slate-800">{barang ? barang.namaBarang : 'Barang Terhapus'}</td>
                      <td className="p-4">
                        <span className="text-[10px] bg-blue-50 text-primary-blue font-bold px-2 py-0.5 rounded">
                          {inst ? inst.nama.split('(')[0] : 'SBNP'}
                        </span>
                      </td>
                      <td className="p-4 text-right font-mono text-xs font-black text-rose-600 pr-6">-{bk.jumlah} PCS</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeSubTab === 'pemakaian' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden space-y-4">
          <div className="p-5 border-b border-slate-100">
            <h2 className="text-base font-bold text-slate-800">Evaluasi &amp; Monitoring Pemakaian Bulanan</h2>
            <p className="text-xs text-slate-400">
              Riwayat akumulasi pengeluaran fisik jatah RKKL masing-masing instalasi per bulan berjalan.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-[11px] font-sans text-slate-400 uppercase tracking-widest font-bold">
                  <th className="p-4 pl-6">Periode Agenda</th>
                  <th className="p-4">Instalasi Pengguna</th>
                  <th className="p-4">Deskripsi Suku Cadang Barang</th>
                  <th className="p-4 text-right pr-6">Alokasi Pemakaian Berjalan</th>
                </tr>
              </thead>
              <tbody>
                {pemakaianBulanans.map(pm => {
                  const barang = barangs.find(b => b.id === pm.barangId);
                  const inst = instalasis.find(i => i.id === pm.instalasiId);
                  return (
                    <tr key={pm.id} className="border-b border-slate-105 hover:bg-slate-50/40">
                      <td className="p-4 pl-6">
                        <strong className="text-xs text-slate-800 block">
                          {formatBulan(pm.bulan)}
                        </strong>
                        <span className="text-[10px] font-mono text-slate-400">Tahun: {pm.tahun}</span>
                      </td>
                      <td className="p-4">
                        <span className="text-xs text-primary-navy font-bold">{inst ? inst.nama : 'Umum'}</span>
                      </td>
                      <td className="p-4 text-xs font-bold text-slate-705 text-slate-700">{barang ? barang.namaBarang : 'Barang Terhapus'}</td>
                      <td className="p-4 text-right font-mono text-xs font-black text-slate-800 pr-6">{pm.jumlah} PCS</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}
