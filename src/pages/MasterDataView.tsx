/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Package, Tags, ShieldAlert, Plus, Edit, Trash2, 
  Settings, Check, X, Server, Building2, Anchor
} from 'lucide-react';
import { 
  Barang, KategoriBarang, SatuanBarang, InstalasiKerja 
} from '../types';

interface MasterDataProps {
  barangs: Barang[];
  kategoris: KategoriBarang[];
  satuans: SatuanBarang[];
  instalasis: InstalasiKerja[];
  onAddBarang: (b: Omit<Barang, 'id'>) => void;
  onUpdateBarang: (id: string, b: Partial<Barang>) => void;
  onDeleteBarang: (id: string) => void;
  onAddKategori: (k: Omit<KategoriBarang, 'id'>) => void;
  onAddSatuan: (s: Omit<SatuanBarang, 'id'>) => void;
}

export default function MasterDataView({
  barangs,
  kategoris,
  satuans,
  instalasis,
  onAddBarang,
  onUpdateBarang,
  onDeleteBarang,
  onAddKategori,
  onAddSatuan
}: MasterDataProps) {
  
  const [subTab, setSubTab] = useState<'barang' | 'kategori' | 'satuan' | 'instalasi'>('barang');

  // Form states for adding items
  const [showAddBarangForm, setShowAddBarangForm] = useState(false);
  const [newBarang, setNewBarang] = useState({
    kodeBarang: '',
    namaBarang: '',
    kategoriId: kategoris[0]?.id || '',
    satuanId: satuans[0]?.id || '',
    keterangan: '',
    statusAktif: 'Aktif' as 'Aktif' | 'Nonaktif'
  });

  const [showAddKategoriForm, setShowAddKategoriForm] = useState(false);
  const [newKategori, setNewKategori] = useState({
    nama: '',
    kodePrefix: '',
    deskripsi: ''
  });

  const [showAddSatuanForm, setShowAddSatuanForm] = useState(false);
  const [newSatuan, setNewSatuan] = useState({
    nama: '',
    singkatan: ''
  });

  // Submit handlers
  const handleBarangSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBarang.kodeBarang || !newBarang.namaBarang) return;
    
    onAddBarang(newBarang);
    setNewBarang({
      kodeBarang: '',
      namaBarang: '',
      kategoriId: kategoris[0]?.id || '',
      satuanId: satuans[0]?.id || '',
      keterangan: '',
      statusAktif: 'Aktif'
    });
    setShowAddBarangForm(false);
  };

  const handleKategoriSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKategori.nama || !newKategori.kodePrefix) return;
    onAddKategori(newKategori);
    setNewKategori({ nama: '', kodePrefix: '', deskripsi: '' });
    setShowAddKategoriForm(false);
  };

  const handleSatuanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSatuan.nama || !newSatuan.singkatan) return;
    onAddSatuan(newSatuan);
    setNewSatuan({ nama: '', singkatan: '' });
    setShowAddSatuanForm(false);
  };

  // Toggle status aktif barang
  const toggleStatusBarang = (barangId: string, currentStatus: 'Aktif' | 'Nonaktif') => {
    const nextStatus = currentStatus === 'Aktif' ? 'Nonaktif' : 'Aktif';
    onUpdateBarang(barangId, { statusAktif: nextStatus });
  };

  return (
    <div className="space-y-6">
      {/* Tab bar header */}
      <div className="bg-white border border-slate-200 rounded-xl p-2 flex flex-wrap gap-1 shadow-xs">
        {[
          { id: 'barang', label: 'Master Barang', icon: Package },
          { id: 'kategori', label: 'Kategori Barang', icon: Tags },
          { id: 'satuan', label: 'Satuan Barang', icon: Server },
          { id: 'instalasi', label: 'Instalasi Kerja', icon: Building2 }
        ].map(t => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setSubTab(t.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                subTab === t.id 
                  ? 'bg-primary-navy text-white shadow-sm'
                  : 'text-slate-605 hover:bg-slate-105 text-slate-500 hover:text-slate-800'
              }`}
            >
              <Icon className="h-4 w-4" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* View Content based on active subTab */}
      {subTab === 'barang' && (
        <div className="bg-white rounded-xl border border-slate-205 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-base font-bold text-slate-800">Manajemen Master Barang</h2>
              <p className="text-xs text-slate-400">Total terdaftar: <strong>{barangs.length} item</strong> persediaan.</p>
            </div>
            <button 
              onClick={() => setShowAddBarangForm(!showAddBarangForm)}
              className="bg-primary-blue hover:bg-primary-navy text-white text-xs font-bold py-2 px-4 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer shadow-xs"
            >
              {showAddBarangForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              {showAddBarangForm ? 'Batal Tambah' : 'Tambah Barang Baru'}
            </button>
          </div>

          {/* Form to Add New Barang */}
          {showAddBarangForm && (
            <form onSubmit={handleBarangSubmit} className="p-6 bg-slate-50 border-b border-slate-150 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Kode Barang <span className="text-red-500">*</span></label>
                <input 
                  type="text" 
                  placeholder="Contoh: BRG-SBNP-101"
                  value={newBarang.kodeBarang}
                  onChange={e => setNewBarang({...newBarang, kodeBarang: e.target.value.toUpperCase()})}
                  className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs focus:ring-1 focus:ring-primary-blue outline-hidden"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Nama Barang <span className="text-red-500">*</span></label>
                <input 
                  type="text" 
                  placeholder="Nama Lengkap Suku Cadang"
                  value={newBarang.namaBarang}
                  onChange={e => setNewBarang({...newBarang, namaBarang: e.target.value})}
                  className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs focus:ring-1 focus:ring-primary-blue outline-hidden"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Kategori Barang</label>
                <select 
                  value={newBarang.kategoriId}
                  onChange={e => setNewBarang({...newBarang, kategoriId: e.target.value})}
                  className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs focus:ring-1 focus:ring-primary-blue outline-hidden"
                >
                  {kategoris.map(k => <option key={k.id} value={k.id}>{k.nama}</option>)}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Satuan Barang</label>
                <select 
                  value={newBarang.satuanId}
                  onChange={e => setNewBarang({...newBarang, satuanId: e.target.value})}
                  className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs focus:ring-1 focus:ring-primary-blue outline-hidden"
                >
                  {satuans.map(s => <option key={s.id} value={s.id}>{s.nama} ({s.singkatan})</option>)}
                </select>
              </div>

              <div className="space-y-1 md:col-span-2">
                <label className="text-xs font-bold text-slate-700 block">Keterangan / Spesifikasi</label>
                <input 
                  type="text" 
                  placeholder="Spesifikasi teknis, merek, jarak pantau, atau fungsi utama."
                  value={newBarang.keterangan}
                  onChange={e => setNewBarang({...newBarang, keterangan: e.target.value})}
                  className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs focus:ring-1 focus:ring-primary-blue outline-hidden"
                />
              </div>

              <div className="md:col-span-3 flex justify-end gap-2 pt-2 border-t border-slate-200">
                <button 
                  type="button" 
                  onClick={() => setShowAddBarangForm(false)}
                  className="px-4 py-2 text-xs bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg font-bold"
                >
                  Batalkan
                </button>
                <button 
                  type="submit" 
                  className="px-5 py-2 text-xs bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold shadow-xs"
                >
                  Simpan Master Barang
                </button>
              </div>
            </form>
          )}

          {/* Table list of Master Barang */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-[11px] font-sans text-slate-400 uppercase tracking-widest font-bold">
                  <th className="p-4 pl-6">Kode Barang</th>
                  <th className="p-4">Nama Barang & Deskripsi</th>
                  <th className="p-4">Kategori</th>
                  <th className="p-4">Satuan</th>
                  <th className="p-4 text-center">Status</th>
                  <th className="p-4 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {barangs.map((item) => {
                  const kategori = kategoris.find(k => k.id === item.kategoriId);
                  const satuan = satuans.find(s => s.id === item.satuanId);
                  return (
                    <tr key={item.id} className="border-b border-slate-105 hover:bg-slate-50/50">
                      <td className="p-4 pl-6 font-mono text-xs font-black text-slate-600">{item.kodeBarang}</td>
                      <td className="p-4">
                        <span className="block text-xs font-bold text-slate-800 leading-tight">{item.namaBarang}</span>
                        {item.keterangan && <span className="block text-[10px] text-slate-405 leading-snug text-slate-500 mt-1">{item.keterangan}</span>}
                      </td>
                      <td className="p-4">
                        <span className="text-[10px] bg-sky-50 text-sky-700 font-bold px-2 py-1 rounded border border-sky-100">
                          {kategori ? kategori.nama.split('(')[0] : 'Umum'}
                        </span>
                      </td>
                      <td className="p-4 font-mono text-xs text-slate-650">{satuan ? satuan.singkatan : 'PCS'}</td>
                      <td className="p-4 text-center">
                        <button 
                          onClick={() => toggleStatusBarang(item.id, item.statusAktif)}
                          className={`text-[10px] px-2.5 py-1 rounded-full font-bold cursor-pointer transition-colors ${
                            item.statusAktif === 'Aktif'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                              : 'bg-red-50 text-red-700 border border-red-105'
                          }`}
                        >
                          {item.statusAktif}
                        </button>
                      </td>
                      <td className="p-4 text-center">
                        <button 
                          onClick={() => onDeleteBarang(item.id)}
                          className="text-red-500 hover:text-red-700 p-1.5 hover:bg-red-50 rounded-lg inline-block cursor-pointer transition-colors"
                          title="Hapus barang"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Subtab: Kategori */}
      {subTab === 'kategori' && (
        <div className="bg-white rounded-xl border border-slate-205 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex justify-between items-center">
            <div>
              <h2 className="text-base font-bold text-slate-800">Kategori Inventaris</h2>
              <p className="text-xs text-slate-400">Total kategori: {kategoris.length} klasifikasi.</p>
            </div>
            <button 
              onClick={() => setShowAddKategoriForm(!showAddKategoriForm)}
              className="bg-primary-blue hover:bg-primary-navy text-white text-xs font-bold py-2 px-4 rounded-lg flex items-center gap-1 cursor-pointer"
            >
              {showAddKategoriForm ? 'Batal' : 'Kategori Baru'}
            </button>
          </div>

          {showAddKategoriForm && (
            <form onSubmit={handleKategoriSubmit} className="p-6 bg-slate-50 border-b border-slate-150 space-y-4">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest">Tambah Kategori Baru</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">Nama Kategori</label>
                  <input 
                    type="text" 
                    placeholder="Contoh: Suku Cadang SBNP"
                    value={newKategori.nama}
                    onChange={e => setNewKategori({...newKategori, nama: e.target.value})}
                    className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs focus:ring-1 focus:ring-primary-play"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">Kode Prefix (Inisial)</label>
                  <input 
                    type="text" 
                    placeholder="Contoh: SBNP"
                    value={newKategori.kodePrefix}
                    onChange={e => setNewKategori({...newKategori, kodePrefix: e.target.value.toUpperCase()})}
                    className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs focus:ring-1 focus:ring-primary-play"
                    required
                  />
                </div>
                <div className="space-y-1 sm:col-span-2">
                  <label className="text-xs font-bold text-slate-700 block">Deskripsi Kategori</label>
                  <input 
                    type="text" 
                    placeholder="Tulis ringkasan barang apa saja yang masuk kelompok ini."
                    value={newKategori.deskripsi}
                    onChange={e => setNewKategori({...newKategori, deskripsi: e.target.value})}
                    className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs focus:ring-1"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <button type="submit" className="px-4 py-2 text-xs bg-emerald-600 text-white font-bold rounded-lg cursor-pointer">
                  Simpan Kategori
                </button>
              </div>
            </form>
          )}

          <div className="p-5 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {kategoris.map(k => (
              <div key={k.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono font-bold bg-slate-200 text-slate-700 px-2 py-0.5 rounded">
                    Prefix: {k.kodePrefix}
                  </span>
                  <Tags className="h-4 w-4 text-slate-400" />
                </div>
                <h4 className="text-xs font-bold text-slate-800">{k.nama}</h4>
                <p className="text-[11px] text-slate-500 leading-snug line-clamp-3">{k.deskripsi}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Subtab: Satuan */}
      {subTab === 'satuan' && (
        <div className="bg-white rounded-xl border border-slate-205 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex justify-between items-center">
            <div>
              <h2 className="text-base font-bold text-slate-800">Master Satuan Barang</h2>
              <p className="text-xs text-slate-400">Total satuan terdaftar: {satuans.length}</p>
            </div>
            <button 
              onClick={() => setShowAddSatuanForm(!showAddSatuanForm)}
              className="bg-primary-blue hover:bg-primary-navy text-white text-xs font-bold py-2 px-4 rounded-lg flex items-center gap-1 cursor-pointer"
            >
              {showAddSatuanForm ? 'Batal' : 'Satuan Baru'}
            </button>
          </div>

          {showAddSatuanForm && (
            <form onSubmit={handleSatuanSubmit} className="p-6 bg-slate-50 border-b border-slate-150 space-y-4">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest">Tambah Satuan Baru</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">Nama Satuan (Panjang)</label>
                  <input 
                    type="text" 
                    placeholder="Contoh: Pieces"
                    value={newSatuan.nama}
                    onChange={e => setNewSatuan({...newSatuan, nama: e.target.value})}
                    className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 block">Singkatan / Tag</label>
                  <input 
                    type="text" 
                    placeholder="Contoh: PCS"
                    value={newSatuan.singkatan}
                    onChange={e => setNewSatuan({...newSatuan, singkatan: e.target.value.toUpperCase()})}
                    className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs"
                    required
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <button type="submit" className="px-4 py-2 text-xs bg-emerald-600 text-white font-bold rounded-lg cursor-pointer">
                  Simpan Satuan
                </button>
              </div>
            </form>
          )}

          <div className="p-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {satuans.map(s => (
              <div key={s.id} className="p-4 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-center space-y-1 transition-colors">
                <span className="block text-xs font-black font-mono text-primary-navy">{s.singkatan}</span>
                <span className="block text-[10px] text-slate-500 truncate">{s.nama}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Subtab: Instalasi */}
      {subTab === 'instalasi' && (
        <div className="bg-white rounded-xl border border-slate-205 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-slate-100">
            <h2 className="text-base font-bold text-slate-800">Daftar Instalasi Kerja Terdaftar</h2>
            <p className="text-xs text-slate-400">Grup stasiun atau bidang kerja di Distrik Navigasi Palembang yang berhak mengajukan quota &amp; barang.</p>
          </div>

          <div className="p-5 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {instalasis.map(inst => (
              <div key={inst.id} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs flex flex-col justify-between">
                <div className="bg-gradient-to-r from-primary-navy to-primary-blue text-white p-4">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] uppercase font-mono tracking-widest font-bold text-amber-300">
                      ID: {inst.kode}
                    </span>
                    <Anchor className="h-4 w-4 text-slate-305 text-sky-200" />
                  </div>
                  <h4 className="text-xs font-bold mt-2 font-display">{inst.nama}</h4>
                </div>
                <div className="p-4 space-y-2 text-xs">
                  <div className="flex justify-between border-b border-slate-100 pb-1.5">
                    <span className="text-slate-400">Kepala Instalasi</span>
                    <strong className="text-slate-800 text-right">{inst.kepalaInstalasi}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">NIP Kepala</span>
                    <strong className="text-slate-700 font-mono text-[11px]">{inst.nipKepala}</strong>
                  </div>
                </div>
                <div className="bg-slate-50 px-4 py-2.5 border-t border-slate-100 flex justify-end text-[11px] font-semibold text-primary-blue">
                  <span>Distrik Navigasi PLG • Unit Kerja</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
