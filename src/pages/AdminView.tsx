/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Users as UsersIcon, Settings, User as UserIcon, Shield, 
  AlertTriangle, Check, RefreshCw, Trash2
} from 'lucide-react';
import { User, SystemConfig } from '../types';

interface AdminViewProps {
  users: User[];
  systemConfig: SystemConfig;
  currentUser: User;
  onAddUser: (u: Omit<User, 'id' | 'status'>) => void;
  onDeleteUser: (id: string) => void;
  onUpdateConfig: (cfg: SystemConfig) => void;
  onUpdateCurrentUser: (u: Partial<User>) => void;
}

export default function AdminView({
  users,
  systemConfig,
  currentUser,
  onAddUser,
  onDeleteUser,
  onUpdateConfig,
  onUpdateCurrentUser
}: AdminViewProps) {

  const [activeSubTab, setActiveSubTab] = useState<'profile' | 'users' | 'settings'>('profile');

  // Profile forms
  const [profName, setProfName] = useState(currentUser.name);
  const [profEmail, setProfEmail] = useState(currentUser.email);
  const [profNip, setProfNip] = useState(currentUser.nip);
  const [profJab, setProfJab] = useState(currentUser.jabatan);

  // User forms
  const [showAddUser, setShowAddUser] = useState(false);
  const [newUsr, setNewUsr] = useState({
    name: '',
    email: '',
    nip: '',
    jabatan: '',
    role: 'PETUGAS_GUDANG' as 'ADMIN' | 'PETUGAS_GUDANG'
  });

  // Settings forms
  const [cfgThresh, setCfgThresh] = useState(systemConfig.thresholdHampirHabis);
  const [cfgYear, setCfgYear] = useState(systemConfig.tahunAnggaranAktif);
  const [cfgChief, setCfgChief] = useState(systemConfig.kepalaKantor);
  const [cfgNipChief, setCfgNipChief] = useState(systemConfig.nipKepalaKantor);

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateCurrentUser({
      name: profName,
      email: profEmail,
      nip: profNip,
      jabatan: profJab
    });
    alert('[SIMULATOR] Profil Anda berhasil diupdate ke sistem!');
  };

  const handleUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUsr.name || !newUsr.nip || !newUsr.email) return;
    
    onAddUser(newUsr);
    setShowAddUser(false);
    setNewUsr({
      name: '',
      email: '',
      nip: '',
      jabatan: '',
      role: 'PETUGAS_GUDANG'
    });
  };

  const handleConfigSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateConfig({
      namaInstansi: systemConfig.namaInstansi,
      distrikNavigasi: systemConfig.distrikNavigasi,
      tahunAnggaranAktif: cfgYear,
      thresholdHampirHabis: cfgThresh,
      kepalaKantor: cfgChief,
      nipKepalaKantor: cfgNipChief
    });
    alert('[SIMULATOR] Pengaturan database logistik berhasil disimpan!');
  };

  return (
    <div className="space-y-6">
      {/* Tab selection header */}
      <div className="bg-white border border-slate-200 rounded-xl p-2 flex flex-wrap gap-1 shadow-xs">
        <button
          onClick={() => setActiveSubTab('profile')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
            activeSubTab === 'profile' 
              ? 'bg-primary-navy text-white shadow-sm'
              : 'text-slate-655 text-slate-505 hover:bg-slate-105 hover:text-slate-800'
          }`}
        >
          <UserIcon className="h-4 w-4" />
          Page 18: Profil Pengguna
        </button>
        {currentUser.role === 'ADMIN' && (
          <>
            <button
              onClick={() => setActiveSubTab('users')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                activeSubTab === 'users' 
                  ? 'bg-primary-navy text-white shadow-sm'
                  : 'text-slate-655 text-slate-505 hover:bg-slate-105 hover:text-slate-800'
              }`}
            >
              <UsersIcon className="h-4 w-4" />
              Page 3: Manajemen Otoritas User
            </button>
            <button
              onClick={() => setActiveSubTab('settings')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                activeSubTab === 'settings' 
                  ? 'bg-primary-navy text-white shadow-sm'
                  : 'text-slate-605 text-slate-505 hover:bg-slate-105 hover:text-slate-800'
              }`}
            >
              <Settings className="h-4 w-4" />
              Page 19: Pengaturan Parameter Sistem
            </button>
          </>
        )}
      </div>

      {activeSubTab === 'profile' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden md:max-w-2xl mx-auto">
          <div className="p-5 border-b border-slate-100 bg-primary-navy text-white flex items-center gap-3">
            <UserIcon className="h-6 w-6 text-amber-400" />
            <div>
              <h2 className="text-base font-bold">Biodata Keanggotaan Terdaftar</h2>
              <p className="text-[11px] text-slate-250">Sesuai dengan basis Kementerian Perhubungan RI.</p>
            </div>
          </div>

          <form onSubmit={handleProfileSubmit} className="p-6 space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="font-bold text-slate-600 block">Nama Lengkap &amp; Gelar</label>
                <input 
                  type="text"
                  value={profName}
                  onChange={e => setProfName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded p-2 focus:ring-1"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-600 block">Email Institusi Dephub</label>
                <input 
                  type="email"
                  value={profEmail}
                  onChange={e => setProfEmail(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded p-2 focus:ring-1"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-600 block">NIP (Nomor Induk Pegawai)</label>
                <input 
                  type="text"
                  value={profNip}
                  onChange={e => setProfNip(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded p-2 font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-600 block">Jabatan / Fungsional</label>
                <input 
                  type="text"
                  value={profJab}
                  onChange={e => setProfJab(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded p-2"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <button type="submit" className="bg-primary-navy text-white py-2 px-5 rounded-lg font-bold cursor-pointer hover:bg-primary-blue">
                Update Profil Pribadi
              </button>
            </div>
          </form>
        </div>
      )}

      {activeSubTab === 'users' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50">
            <div>
              <h2 className="text-base font-bold text-slate-800">Manajemen Registrasi Akun Pegawai</h2>
              <p className="text-xs text-slate-400">Pemberian wewenang akses login operator gudang vs admin.</p>
            </div>
            <button
              onClick={() => setShowAddUser(!showAddUser)}
              className="bg-primary-blue hover:bg-primary-navy text-white text-xs font-bold py-2 px-4 rounded-lg flex items-center gap-1 cursor-pointer transition-all"
            >
              {showAddUser ? 'Tutup Batal' : 'Daftarkan Akun Pegawai'}
            </button>
          </div>

          {showAddUser && (
            <form onSubmit={handleUserSubmit} className="p-6 bg-slate-50 border-b border-slate-150 grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700 block">Nama Pegawai</label>
                <input 
                  type="text"
                  placeholder="Contoh: Rian Wijaya"
                  value={newUsr.name}
                  onChange={e => setNewUsr({...newUsr, name: e.target.value})}
                  className="w-full bg-white border border-slate-300 rounded p-2"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 block">Email Kantor</label>
                <input 
                  type="email"
                  placeholder="rian@dephub.go.id"
                  value={newUsr.email}
                  onChange={e => setNewUsr({...newUsr, email: e.target.value})}
                  className="w-full bg-white border border-slate-300 rounded p-2"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 block">NIP Pegawai</label>
                <input 
                  type="text"
                  placeholder="19xxxxxxxxxx"
                  value={newUsr.nip}
                  onChange={e => setNewUsr({...newUsr, nip: e.target.value})}
                  className="w-full bg-white border border-slate-300 rounded p-2 font-mono"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 block">Wewenang / Hak Akses</label>
                <select
                  value={newUsr.role}
                  onChange={e => setNewUsr({...newUsr, role: e.target.value as any})}
                  className="w-full bg-white border border-slate-300 rounded p-2"
                >
                  <option value="PETUGAS_GUDANG">Petugas Gudang (Operator)</option>
                  <option value="ADMIN">Admin (Kasubbag Keuangan)</option>
                </select>
              </div>

              <div className="md:col-span-4 flex justify-end gap-2 pt-2 border-t border-slate-200">
                <button type="submit" className="bg-emerald-600 text-white font-bold py-2 px-4 rounded-lg cursor-pointer hover:bg-emerald-700">
                  Save Akun Pegawai
                </button>
              </div>
            </form>
          )}

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                  <th className="p-4 pl-6">Pegawai</th>
                  <th className="p-4">Alamat Email</th>
                  <th className="p-4">Hak Kewenangan</th>
                  <th className="p-4 text-center">Status</th>
                  <th className="p-4 text-center">Aksi Hapus</th>
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u.id} className="border-b border-slate-100 hover:bg-slate-50/50">
                    <td className="p-4 pl-6">
                      <strong className="text-slate-805 block">{u.name}</strong>
                      <span className="text-[10px] text-slate-400 font-mono">NIP: {u.nip}</span>
                    </td>
                    <td className="p-4 font-mono text-slate-600">{u.email}</td>
                    <td className="p-4">
                      <span className={`text-[9px] font-mono tracking-widest font-black px-2 py-0.5 rounded border uppercase ${
                        u.role === 'ADMIN'
                          ? 'bg-purple-55 bg-purple-50 text-purple-700 border-purple-100'
                          : 'bg-blue-50 text-primary-blue border-blue-100'
                      }`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <span className="bg-emerald-50 text-emerald-750 font-bold px-2 py-0.5 rounded border border-emerald-100">
                        {u.status}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <button 
                        onClick={() => onDeleteUser(u.id)}
                        className="text-red-505 text-red-500 hover:bg-red-50 p-1.5 rounded transition-colors cursor-pointer"
                        title="Hapus user"
                        disabled={u.id === currentUser.id}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeSubTab === 'settings' && (
        <div className="bg-white rounded-xl border border-slate-205 shadow-sm overflow-hidden md:max-w-2xl mx-auto">
          <div className="p-5 border-b border-slate-100 bg-slate-50 flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-amber-500" />
            <h2 className="text-base font-bold text-slate-800">Ubah Konfigurasi Parameter Logis</h2>
          </div>

          <form onSubmit={handleConfigSubmit} className="p-6 space-y-4 text-xs">
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="font-bold text-slate-655 block">Ambang Batas Stok Kritis Gudang (Threshold PCS)</label>
                <input 
                  type="number"
                  value={cfgThresh}
                  onChange={e => setCfgThresh(parseInt(e.target.value) || 15)}
                  className="w-full bg-slate-50 border border-slate-300 rounded p-2.5 font-bold font-mono text-center text-rose-600"
                />
                <span className="block text-[10px] text-slate-400">Merupakan batas pemicu tanda bahaya &lsquo;Perlu Pengadaan&rsquo;.</span>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-655 block">Tahun Anggaran Berjalan (Pagu RKKL)</label>
                <select
                  value={cfgYear}
                  onChange={e => setCfgYear(parseInt(e.target.value) || 2026)}
                  className="w-full bg-slate-50 border border-slate-300 rounded p-2"
                >
                  <option value={2026}>TA 2026</option>
                  <option value={2025}>TA 2025</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-655 block">Nama Kepala Kantor (Signer Laporan)</label>
                <input 
                  type="text"
                  value={cfgChief}
                  onChange={e => setCfgChief(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded p-2 font-semibold"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-655 block">NIP Kepala Kantor</label>
                <input 
                  type="text"
                  value={cfgNipChief}
                  onChange={e => setCfgNipChief(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded p-2 font-mono"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <button type="submit" className="bg-primary-navy hover:bg-primary-blue text-white font-bold py-2 px-5 rounded-lg cursor-pointer">
                Simpan Konfigurasi &amp; Re-Build
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}
