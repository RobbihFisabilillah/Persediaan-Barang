/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  FileSpreadsheet, ClipboardCopy, Plus, Edit, Trash2, 
  Search, Check, X, Building, DollarSign, Calendar
} from 'lucide-react';
import { 
  Barang, InstalasiKerja, RKKL, SaldoAwal, SystemConfig 
} from '../types';

interface RKKLViewProps {
  barangs: Barang[];
  instalasis: InstalasiKerja[];
  rkkls: RKKL[];
  saldoAwals: SaldoAwal[];
  systemConfig: SystemConfig;
  onAddRKKL: (r: Omit<RKKL, 'id'>) => void;
  onAddSaldoAwal: (s: Omit<SaldoAwal, 'id'>) => void;
}

export default function RKKLView({
  barangs,
  instalasis,
  rkkls,
  saldoAwals,
  systemConfig,
  onAddRKKL,
  onAddSaldoAwal
}: RKKLViewProps) {

  const [activeSubTab, setActiveSubTab] = useState<'rkkl' | 'saldo'>('rkkl');

  // Filtrations
  const [filterInstalasi, setFilterInstalasi] = useState('ALL');
  
  // Forms
  const [showAddRKKL, setShowAddRKKL] = useState(false);
  const [newRkkl, setNewRkkl] = useState({
    tahunAnggaran: systemConfig.tahunAnggaranAktif,
    instalasiId: instalasis[0]?.id || '',
    barangId: barangs[0]?.id || '',
    jumlahKebutuhan: 1
  });

  const [showAddSaldo, setShowAddSaldo] = useState(false);
  const [newSaldo, setNewSaldo] = useState({
    tahun: systemConfig.tahunAnggaranAktif,
    barangId: barangs[0]?.id || '',
    jumlah: 0
  });

  const handleRkklSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRkkl.instalasiId || !newRkkl.barangId || newRkkl.jumlahKebutuhan <= 0) return;
    
    onAddRKKL(newRkkl);
    setShowAddRKKL(false);
    setNewRkkl({
      tahunAnggaran: systemConfig.tahunAnggaranAktif,
      instalasiId: instalasis[0]?.id || '',
      barangId: barangs[0]?.id || '',
      jumlahKebutuhan: 1
    });
  };

  const handleSaldoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSaldo.barangId || newSaldo.jumlah < 0) return;
    
    onAddSaldoAwal(newSaldo);
    setShowAddSaldo(false);
    setNewSaldo({
      tahun: systemConfig.tahunAnggaranAktif,
      barangId: barangs[0]?.id || '',
      jumlah: 0
    });
  };

  // Filtered lists
  const filteredRkkls = rkkls.filter(r => {
    if (filterInstalasi !== 'ALL' && r.instalasiId !== filterInstalasi) return false;
    return r.tahunAnggaran === systemConfig.tahunAnggaranAktif;
  });

  return (
    <div className="space-y-6">
      {/* Subtab selection header */}
      <div className="bg-white border border-slate-200 rounded-xl p-2 flex flex-wrap gap-1 shadow-xs">
        <button
          onClick={() => setActiveSubTab('rkkl')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
            activeSubTab === 'rkkl' 
              ? 'bg-primary-navy text-white shadow-sm'
              : 'text-slate-605 text-slate-500 hover:bg-slate-105 hover:text-slate-800'
          }`}
        >
          <FileSpreadsheet className="h-4 w-4" />
          Rencana Kebutuhan Riil (RKKL Tahunan)
        </button>
        <button
          onClick={() => setActiveSubTab('saldo')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
            activeSubTab === 'saldo' 
              ? 'bg-primary-navy text-white shadow-sm'
              : 'text-slate-605 text-slate-500 hover:bg-slate-105 hover:text-slate-800'
          }`}
        >
          <ClipboardCopy className="h-4 w-4" />
          Saldo Awal Persediaan
        </button>
      </div>

      {activeSubTab === 'rkkl' ? (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden space-y-4">
          <div className="p-5 border-b border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h2 className="text-base font-bold text-slate-800">RKKL Tahunan (Rencana Kerja &amp; Kebutuhan Barang)</h2>
              <p className="text-xs text-slate-400">
                Pagu pagu limit pemakaian barang per instalasi dinas untuk Tahun Anggaran {systemConfig.tahunAnggaranAktif}.
              </p>
            </div>
            <button 
              onClick={() => setShowAddRKKL(!showAddRKKL)}
              className="bg-primary-blue hover:bg-primary-navy text-white text-xs font-bold py-2 px-4 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer shadow-xs"
            >
              {showAddRKKL ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              {showAddRKKL ? 'Batal Alokasi' : 'Alokasikan Jatah RKKL'}
            </button>
          </div>

          {showAddRKKL && (
            <form onSubmit={handleRkklSubmit} className="p-6 bg-slate-50 border-b border-slate-150 grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Tahun Anggaran</label>
                <div className="flex items-center bg-slate-200/60 p-2 text-xs rounded-lg border border-slate-300 font-bold select-none text-slate-600 gap-1.5">
                  <Calendar className="h-4 w-4 text-slate-500" />
                  {systemConfig.tahunAnggaranAktif} (Pagu Aktif)
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Instalasi Kerja Penerima</label>
                <select 
                  value={newRkkl.instalasiId}
                  onChange={e => setNewRkkl({...newRkkl, instalasiId: e.target.value})}
                  className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs focus:ring-1 focus:ring-primary-blue outline-hidden"
                >
                  {instalasis.map(i => <option key={i.id} value={i.id}>{i.nama}</option>)}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Barang Inventaris</label>
                <select 
                  value={newRkkl.barangId}
                  onChange={e => setNewRkkl({...newRkkl, barangId: e.target.value})}
                  className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs focus:ring-1 focus:ring-primary-blue outline-hidden"
                >
                  {barangs.map(b => <option key={b.id} value={b.id}>{b.namaBarang}</option>)}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Kuantitas Jatah Tahunan</label>
                <input 
                  type="number" 
                  min={1}
                  value={newRkkl.jumlahKebutuhan}
                  onChange={e => setNewRkkl({...newRkkl, jumlahKebutuhan: parseInt(e.target.value) || 1})}
                  className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs focus:ring-1 focus:ring-primary-blue outline-hidden"
                  required
                />
              </div>

              <div className="md:col-span-4 flex justify-end gap-2 pt-2 border-t border-slate-200">
                <button type="submit" className="px-5 py-2 text-xs bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg cursor-pointer">
                  Simpan Kuota Kerja RKKL
                </button>
              </div>
            </form>
          )}

          {/* Table content and filter */}
          <div className="px-5 py-1 flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500">Saring Instalasi:</span>
            <select
              value={filterInstalasi}
              onChange={e => setFilterInstalasi(e.target.value)}
              className="bg-slate-50 border border-slate-250 p-1.5 px-3 uppercase text-[11px] font-bold rounded-lg font-mono"
            >
              <option value="ALL">SEMUA INSTALASI</option>
              {instalasis.map(inst => <option key={inst.id} value={inst.id}>{inst.nama}</option>)}
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-[11px] font-sans text-slate-400 uppercase tracking-widest font-bold">
                  <th className="p-4 pl-6">Instalasi Kerja</th>
                  <th className="p-4">Kode &amp; Nama Suku Cadang</th>
                  <th className="p-4 text-center">Tahun Anggaran</th>
                  <th className="p-4 text-right pr-6">Pagu Jatah Tahunan</th>
                </tr>
              </thead>
              <tbody>
                {filteredRkkls.map(r => {
                  const inst = instalasis.find(i => i.id === r.instalasiId);
                  const barang = barangs.find(b => b.id === r.barangId);
                  return (
                    <tr key={r.id} className="border-b border-slate-105 hover:bg-slate-50/40">
                      <td className="p-4 pl-6">
                        <strong className="text-xs text-primary-navy block font-sans">
                          {inst ? inst.nama : 'Umum'}
                        </strong>
                        <span className="text-[10px] text-slate-400 font-mono mt-0.5 block">
                          Kode: {inst ? inst.kode : '-'}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className="block text-xs font-bold text-slate-850 leading-tight">
                          {barang ? barang.namaBarang : 'Barang Terhapus'}
                        </span>
                        <span className="block text-[10px] text-red-500 font-mono mt-0.5 uppercase">
                          {barang ? barang.kodeBarang : '-'}
                        </span>
                      </td>
                      <td className="p-4 text-center font-mono text-xs text-slate-500">{r.tahunAnggaran}</td>
                      <td className="p-4 text-right font-mono text-xs font-black text-slate-805 pr-6">
                        {r.jumlahKebutuhan} {barang ? (barangs.find(b => b.id === r.barangId)?.satuanId === 'sat-3' ? 'LTR' : 'PCS') : 'PCS'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden space-y-4">
          <div className="p-5 border-b border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h2 className="text-base font-bold text-slate-800">Saldo Awal Gudang</h2>
              <p className="text-xs text-slate-400">
                Pencatatan sisa persediaan fisik/stok yang dibawa dari sisa tutup buku tahun sebelumnya.
              </p>
            </div>
            <button 
              onClick={() => setShowAddSaldo(!showAddSaldo)}
              className="bg-primary-blue hover:bg-primary-navy text-white text-xs font-bold py-2 px-4 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer"
            >
              {showAddSaldo ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              {showAddSaldo ? 'Batal' : 'Tambah Saldo Tutup Buku'}
            </button>
          </div>

          {showAddSaldo && (
            <form onSubmit={handleSaldoSubmit} className="p-6 bg-slate-50 border-b border-slate-150 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Sensus Tahun</label>
                <div className="bg-slate-200/60 p-2 text-xs rounded-lg border border-slate-300 font-bold text-slate-600 select-none">
                  {systemConfig.tahunAnggaranAktif}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Barang Inventaris</label>
                <select 
                  value={newSaldo.barangId}
                  onChange={e => setNewSaldo({...newSaldo, barangId: e.target.value})}
                  className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs focus:ring-1 focus:ring-primary-blue outline-hidden"
                >
                  {barangs.map(b => <option key={b.id} value={b.id}>{b.namaBarang}</option>)}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Jumlah Kuantitas Sisa Sebelumnya</label>
                <input 
                  type="number" 
                  min={0}
                  value={newSaldo.jumlah}
                  onChange={e => setNewSaldo({...newSaldo, jumlah: parseInt(e.target.value) || 0})}
                  className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs focus:ring-1 focus:ring-primary-blue outline-hidden"
                  required
                />
              </div>

              <div className="md:col-span-3 flex justify-end gap-2 pt-2 border-t border-slate-200">
                <button type="submit" className="px-5 py-2 text-xs bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg cursor-pointer">
                  Simpan Saldo Sensus Awal
                </button>
              </div>
            </form>
          )}

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-[11px] font-sans text-slate-400 uppercase tracking-widest font-bold">
                  <th className="p-4 pl-6">Kode Barang</th>
                  <th className="p-4">Nama Barang Suku Cadang</th>
                  <th className="p-4 text-center">Tahun Kelayakan</th>
                  <th className="p-4 text-right pr-6">Kuantitas Saldo Awal (Carry Over)</th>
                </tr>
              </thead>
              <tbody>
                {saldoAwals.map(s => {
                  const barang = barangs.find(b => b.id === s.barangId);
                  return (
                    <tr key={s.id} className="border-b border-slate-105 hover:bg-slate-50/40">
                      <td className="p-4 pl-6 font-mono text-xs font-bold text-slate-600">{barang ? barang.kodeBarang : '-'}</td>
                      <td className="p-4 text-xs font-bold text-slate-800">{barang ? barang.namaBarang : 'Barang Terhapus'}</td>
                      <td className="p-4 text-center font-mono text-xs text-slate-500">{s.tahun}</td>
                      <td className="p-4 text-right font-mono text-xs font-black text-emerald-700 pr-6">{s.jumlah} PCS</td>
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
