/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Compass, LayoutDashboard, Database, FileSpreadsheet, 
  ArrowLeftRight, FileCheck, ShieldAlert, FileText, 
  Settings, LogOut, ChevronRight, Menu, HelpCircle, UserCheck, Anchor
} from 'lucide-react';

// Types
import { 
  User, KategoriBarang, SatuanBarang, InstalasiKerja, 
  Barang, RKKL, SaldoAwal, PemakaianBulanan, PermintaanBarang, 
  BarangMasuk, BarangKeluar, SystemConfig 
} from './types';

// Seed Data
import { 
  INITIAL_CONFIG, INITIAL_USERS, INITIAL_KATEGORI, 
  INITIAL_SATUAN, INITIAL_INSTALASI, INITIAL_BARANG, 
  INITIAL_RKKL, INITIAL_SALDO_AWAL, 
  INITIAL_BARANG_MASUK, INITIAL_BARANG_KELUAR, 
  INITIAL_PEMAKAIAN_BULANAN, INITIAL_PERMINTAAN 
} from './initialData';

// Modular Page Views
import DashboardView from './pages/DashboardView';
import MasterDataView from './pages/MasterDataView';
import RKKLView from './pages/RKKLView';
import WarehouseTransactionsView from './pages/WarehouseTransactionsView';
import PermintaanView from './pages/PermintaanView';
import VerifikasiView from './pages/VerifikasiView';
import MonitoringView from './pages/MonitoringView';
import LaporanView from './pages/LaporanView';
import AdminView from './pages/AdminView';
import DeveloperCenter from './components/DeveloperCenter';

export default function App() {
  // Check if state exists in localStorage, otherwise load seeds
  const [systemConfig, setSystemConfig] = useState<SystemConfig>(() => {
    const saved = localStorage.getItem('cfg_config');
    return saved ? JSON.parse(saved) : INITIAL_CONFIG;
  });

  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('cfg_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [kategoris, setKategoris] = useState<KategoriBarang[]>(() => {
    const saved = localStorage.getItem('cfg_kategori');
    return saved ? JSON.parse(saved) : INITIAL_KATEGORI;
  });

  const [satuans, setSatuans] = useState<SatuanBarang[]>(() => {
    const saved = localStorage.getItem('cfg_satuan');
    return saved ? JSON.parse(saved) : INITIAL_SATUAN;
  });

  const [instalasis, setInstalasis] = useState<InstalasiKerja[]>(() => {
    const saved = localStorage.getItem('cfg_instalasi');
    return saved ? JSON.parse(saved) : INITIAL_INSTALASI;
  });

  const [barangs, setBarangs] = useState<Barang[]>(() => {
    const saved = localStorage.getItem('cfg_barang');
    return saved ? JSON.parse(saved) : INITIAL_BARANG;
  });

  const [rkkls, setRkkls] = useState<RKKL[]>(() => {
    const saved = localStorage.getItem('cfg_rkkl');
    return saved ? JSON.parse(saved) : INITIAL_RKKL;
  });

  const [saldoAwals, setSaldoAwals] = useState<SaldoAwal[]>(() => {
    const saved = localStorage.getItem('cfg_saldo');
    return saved ? JSON.parse(saved) : INITIAL_SALDO_AWAL;
  });

  const [barangMasuks, setBarangMasuks] = useState<BarangMasuk[]>(() => {
    const saved = localStorage.getItem('cfg_masuk');
    return saved ? JSON.parse(saved) : INITIAL_BARANG_MASUK;
  });

  const [barangKeluars, setBarangKeluars] = useState<BarangKeluar[]>(() => {
    const saved = localStorage.getItem('cfg_keluar');
    return saved ? JSON.parse(saved) : INITIAL_BARANG_KELUAR;
  });

  const [pemakaianBulanans, setPemakaianBulanans] = useState<PemakaianBulanan[]>(() => {
    const saved = localStorage.getItem('cfg_pemakaian');
    return saved ? JSON.parse(saved) : INITIAL_PEMAKAIAN_BULANAN;
  });

  const [permintaans, setPermintaans] = useState<PermintaanBarang[]>(() => {
    const saved = localStorage.getItem('cfg_permintaan');
    return saved ? JSON.parse(saved) : INITIAL_PERMINTAAN;
  });

  // Authentication State
  const [activeUser, setActiveUser] = useState<User | null>(() => {
    return INITIAL_USERS[0]; // Auto-login first user (Admin) for frictionless previewing
  });
  const [loginEmail, setLoginEmail] = useState('');
  const [loginError, setLoginError] = useState('');

  // Navigation state
  const [activePage, setActivePage] = useState<string>('dashboard');
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('cfg_config', JSON.stringify(systemConfig));
  }, [systemConfig]);

  useEffect(() => {
    localStorage.setItem('cfg_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('cfg_kategori', JSON.stringify(kategoris));
  }, [kategoris]);

  useEffect(() => {
    localStorage.setItem('cfg_satuan', JSON.stringify(satuans));
  }, [satuans]);

  useEffect(() => {
    localStorage.setItem('cfg_instalasi', JSON.stringify(instalasis));
  }, [instalasis]);

  useEffect(() => {
    localStorage.setItem('cfg_barang', JSON.stringify(barangs));
  }, [barangs]);

  useEffect(() => {
    localStorage.setItem('cfg_rkkl', JSON.stringify(rkkls));
  }, [rkkls]);

  useEffect(() => {
    localStorage.setItem('cfg_saldo', JSON.stringify(saldoAwals));
  }, [saldoAwals]);

  useEffect(() => {
    localStorage.setItem('cfg_masuk', JSON.stringify(barangMasuks));
  }, [barangMasuks]);

  useEffect(() => {
    localStorage.setItem('cfg_keluar', JSON.stringify(barangKeluars));
  }, [barangKeluars]);

  useEffect(() => {
    localStorage.setItem('cfg_pemakaian', JSON.stringify(pemakaianBulanans));
  }, [pemakaianBulanans]);

  useEffect(() => {
    localStorage.setItem('cfg_permintaan', JSON.stringify(permintaans));
    // Expose to window object so VerifikasiView can safely query it
    (window as any)._allPermintaanSimulated = permintaans;
  }, [permintaans]);

  // Handle Login simulated
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const found = users.find(u => u.email.toLowerCase() === loginEmail.trim().toLowerCase());
    if (found) {
      if (found.status === 'Nonaktif') {
        setLoginError('Akun Anda dinonaktifkan oleh Administrator!');
        return;
      }
      setActiveUser(found);
      setLoginEmail('');
      setLoginError('');
      setActivePage('dashboard');
    } else {
      setLoginError('Alamat email pegawai tidak terdaftar di database.');
    }
  };

  // State mutation actions
  const handleAddBarang = (b: Omit<Barang, 'id'>) => {
    const newB: Barang = {
      ...b,
      id: `brg-${Date.now()}`
    };
    setBarangs(prev => [newB, ...prev]);
  };

  const handleUpdateBarang = (id: string, updated: Partial<Barang>) => {
    setBarangs(prev => prev.map(b => b.id === id ? { ...b, ...updated } : b));
  };

  const handleDeleteBarang = (id: string) => {
    setBarangs(prev => prev.filter(b => b.id !== id));
  };

  const handleAddKategori = (k: Omit<KategoriBarang, 'id'>) => {
    const nek: KategoriBarang = { ...k, id: `kat-${Date.now()}` };
    setKategoris(prev => [...prev, nek]);
  };

  const handleAddSatuan = (s: Omit<SatuanBarang, 'id'>) => {
    const nes: SatuanBarang = { ...s, id: `sat-${Date.now()}` };
    setSatuans(prev => [...prev, nes]);
  };

  const handleAddRKKL = (r: Omit<RKKL, 'id'>) => {
    const nr: RKKL = { ...r, id: `rk-${Date.now()}` };
    setRkkls(prev => [nr, ...prev]);
  };

  const handleAddSaldoAwal = (s: Omit<SaldoAwal, 'id'>) => {
    const ns: SaldoAwal = { ...s, id: `sa-${Date.now()}` };
    setSaldoAwals(prev => [...prev, ns]);
  };

  const handleAddBarangMasuk = (bm: Omit<BarangMasuk, 'id'>) => {
    const nbm: BarangMasuk = { ...bm, id: `bm-${Date.now()}` };
    setBarangMasuks(prev => [nbm, ...prev]);
  };

  const handleAddBarangKeluar = (bk: Omit<BarangKeluar, 'id'>) => {
    const nbk: BarangKeluar = { ...bk, id: `bk-${Date.now()}` };
    setBarangKeluars(prev => [nbk, ...prev]);
  };

  const handleAddPermintaan = (p: Omit<PermintaanBarang, 'id' | 'jumlahDisetujui' | 'status'>) => {
    const np: PermintaanBarang = {
      ...p,
      id: `req-${Date.now()}`,
      jumlahDisetujui: 0,
      status: 'Menunggu',
      keteranganEvaluasi: 'Sedang dievaluasi oleh Subbagian Keuangan.'
    };
    setPermintaans(prev => [np, ...prev]);
  };

  // VERIFICATION STRATEGY (CRITICAL REQUIREMENT)
  const handleVerifyRequest = (
    id: string, 
    status: 'Disetujui' | 'Ditolak', 
    disetujuiQty: number, 
    keterangan: string
  ) => {
    setPermintaans(prev => prev.map(p => {
      if (p.id !== id) return p;
      return {
        ...p,
        status,
        jumlahDisetujui: disetujuiQty,
        keteranganEvaluasi: keterangan,
        tanggalVerifikasi: new Date().toISOString().split('T')[0]
      };
    }));

    // Find the specific request to manipulate stock
    const target = permintaans.find(p => p.id === id);
    if (target && status === 'Disetujui' && disetujuiQty > 0) {
      // 1. Create a "BarangKeluar" dispatch logs to deplete stock
      const newBK: BarangKeluar = {
        id: `bk-${Date.now()}`,
        tanggal: new Date().toISOString().split('T')[0],
        noDokumen: target.noNotaDinas,
        barangId: target.barangId,
        jumlah: disetujuiQty,
        instalasiId: target.instalasiId
      };
      setBarangKeluars(prev => [newBK, ...prev]);

      // 2. Accumulate or register index in "PemakaianBulanan" log
      const currentMonth = new Date().getMonth() + 1; // 1 - 12
      const currentYear = systemConfig.tahunAnggaranAktif;
      
      setPemakaianBulanans(prev => {
        // Find if exist for same month/year/inst/barang
        const existIdx = prev.findIndex(item => 
          item.bulan === currentMonth && 
          item.tahun === currentYear && 
          item.instalasiId === target.instalasiId && 
          item.barangId === target.barangId
        );

        if (existIdx > -1) {
          const updated = [...prev];
          updated[existIdx] = {
            ...updated[existIdx],
            jumlah: updated[existIdx].jumlah + disetujuiQty
          };
          return updated;
        } else {
          return [
            {
              id: `pm-${Date.now()}`,
              bulan: currentMonth,
              tahun: currentYear,
              instalasiId: target.instalasiId,
              barangId: target.barangId,
              jumlah: disetujuiQty
            },
            ...prev
          ];
        }
      });
    }

    setSelectedRequestId(null);
    setActivePage('permintaan');
  };

  // Simulates procurement (re-stock shortcut)
  const handleSimulateProcure = (barangId: string, qty: number) => {
    const newBM: BarangMasuk = {
      id: `bm-proc-${Date.now()}`,
      tanggal: new Date().toISOString().split('T')[0],
      noDokumen: `SPK-PROCURE-${Date.now().toString().slice(-4)}`,
      barangId,
      jumlah: qty,
      supplier: 'Kementerian Perhubungan RI (APBN Kontrak Pengadaan)'
    };
    setBarangMasuks(prev => [newBM, ...prev]);
    alert('[SYSTEM] Suku cadang berhasil ditingkatkan stoknya! Saldo otomatis terkalibrasi.');
  };

  const handleAddUser = (u: Omit<User, 'id' | 'status'>) => {
    const nu: User = {
      ...u,
      id: `usr-${Date.now()}`,
      status: 'Aktif'
    };
    setUsers(prev => [...prev, nu]);
  };

  const handleDeleteUser = (id: string) => {
    if (activeUser?.id === id) return;
    setUsers(prev => prev.filter(u => u.id !== id));
  };

  const handleUpdateConfig = (cfg: SystemConfig) => {
    setSystemConfig(cfg);
  };

  const handleUpdateCurrentUser = (fields: Partial<User>) => {
    if (!activeUser) return;
    const updated = { ...activeUser, ...fields };
    setActiveUser(updated);
    setUsers(prev => prev.map(u => u.id === activeUser.id ? updated : u));
  };

  // Render view controller
  const renderActivePage = () => {
    if (!activeUser) return <p className="text-red-505 p-6">Sesi telah habis.</p>;

    switch (activePage) {
      case 'dashboard':
        return (
          <DashboardView 
            barangs={barangs}
            barangMasuks={barangMasuks}
            barangKeluars={barangKeluars}
            permintaans={permintaans}
            systemConfig={systemConfig}
            onNavigate={(p) => setActivePage(p)}
            onClickVerify={(id) => {
              setSelectedRequestId(id);
              setActivePage('verifikasi');
            }}
          />
        );
      case 'barang':
      case 'kategori':
      case 'satuan':
      case 'instalasi':
        return (
          <MasterDataView 
            barangs={barangs}
            kategoris={kategoris}
            satuans={satuans}
            instalasis={instalasis}
            onAddBarang={handleAddBarang}
            onUpdateBarang={handleUpdateBarang}
            onDeleteBarang={handleDeleteBarang}
            onAddKategori={handleAddKategori}
            onAddSatuan={handleAddSatuan}
          />
        );
      case 'rkkl':
      case 'saldo-awal':
        return (
          <RKKLView 
            barangs={barangs}
            instalasis={instalasis}
            rkkls={rkkls}
            saldoAwals={saldoAwals}
            systemConfig={systemConfig}
            onAddRKKL={handleAddRKKL}
            onAddSaldoAwal={handleAddSaldoAwal}
          />
        );
      case 'masuk':
      case 'keluar':
      case 'pemakaian':
        return (
          <WarehouseTransactionsView 
            barangs={barangs}
            instalasis={instalasis}
            barangMasuks={barangMasuks}
            barangKeluars={barangKeluars}
            pemakaianBulanans={pemakaianBulanans}
            systemConfig={systemConfig}
            onAddBarangMasuk={handleAddBarangMasuk}
            onAddBarangKeluar={handleAddBarangKeluar}
          />
        );
      case 'permintaan':
        return (
          <PermintaanView 
            barangs={barangs}
            instalasis={instalasis}
            permintaans={permintaans}
            currentUser={activeUser}
            onAddPermintaan={handleAddPermintaan}
            onSelectRequestForVerifikasi={(id) => {
              setSelectedRequestId(id);
              setActivePage('verifikasi');
            }}
          />
        );
      case 'verifikasi':
        return selectedRequestId ? (
          <VerifikasiView 
            requestId={selectedRequestId}
            barangs={barangs}
            instalasis={instalasis}
            rkkls={rkkls}
            saldoAwals={saldoAwals}
            barangMasuks={barangMasuks}
            barangKeluars={barangKeluars}
            pemakaianBulanans={pemakaianBulanans}
            systemConfig={systemConfig}
            onBack={() => {
              setSelectedRequestId(null);
              setActivePage('permintaan');
            }}
            onVerify={handleVerifyRequest}
          />
        ) : (
          <p className="p-6 text-xs text-slate-400">Tidak ada pengajuan yang dipilih.</p>
        );
      case 'monitoring':
      case 'kekurangan':
        return (
          <MonitoringView 
            barangs={barangs}
            saldoAwals={saldoAwals}
            barangMasuks={barangMasuks}
            barangKeluars={barangKeluars}
            systemConfig={systemConfig}
            onSimulateProcure={handleSimulateProcure}
          />
        );
      case 'laporan':
        return (
          <LaporanView 
            barangs={barangs}
            kategoris={kategoris}
            satuans={satuans}
            instalasis={instalasis}
            barangMasuks={barangMasuks}
            barangKeluars={barangKeluars}
            pemakaianBulanans={pemakaianBulanans}
            permintaans={permintaans}
            rkkls={rkkls}
            saldoAwals={saldoAwals}
            systemConfig={systemConfig}
          />
        );
      case 'profil':
      case 'users':
      case 'pengaturan':
        return (
          <AdminView 
            users={users}
            systemConfig={systemConfig}
            currentUser={activeUser}
            onAddUser={handleAddUser}
            onDeleteUser={handleDeleteUser}
            onUpdateConfig={handleUpdateConfig}
            onUpdateCurrentUser={handleUpdateCurrentUser}
          />
        );
      case 'developer':
        return <DeveloperCenter />;
      default:
        return <p className="p-6">Halaman tidak ditemukan.</p>;
    }
  };

  // If not logged in, showcase the authentic ministerial Login Card
  if (!activeUser) {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col justify-between p-6">
        {/* Sky radar decoratives */}
        <div className="absolute top-12 left-12 h-64 w-64 bg-primary-blue/15 rounded-full blur-3xl pointer-events-none select-none"></div>

        <div></div>

        <div className="relative z-10 max-w-sm w-full mx-auto bg-white rounded-2xl border border-slate-700 p-8 shadow-2xl space-y-6">
          
          {/* Logo Heading */}
          <div className="text-center space-y-2">
            <div className="mx-auto h-12 w-12 bg-primary-navy rounded-full border border-amber-405 border-amber-400 flex items-center justify-center text-amber-400">
              <Anchor className="h-6 w-6 animate-pulse" />
            </div>
            <div className="space-y-0.5">
              <span className="block text-[8px] font-bold tracking-widest uppercase text-slate-400">
                KEMENTERIAN PERHUBUNGAN RI
              </span>
              <h1 className="text-xs font-black uppercase text-slate-900 tracking-wider">
                SIPEG NAVIGASI - Palembang
              </h1>
              <span className="block text-[10px] text-slate-500">
                Sistem Manajemen Persediaan Barang Gudang
              </span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4 text-xs">
            {loginError && (
              <div className="bg-red-50 border border-red-200 text-red-700 p-2.5 rounded text-[11px] leading-snug">
                {loginError}
              </div>
            )}

            <div className="space-y-1">
              <label className="font-bold text-slate-700 block">Email Pegawai Kemenhub</label>
              <input 
                type="email"
                placeholder="rian.gudang@hubla.go.id"
                value={loginEmail}
                onChange={e => setLoginEmail(e.target.value)}
                className="w-full bg-slate-50 border border-slate-350 rounded p-2.5 outline-hidden"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-primary-navy hover:bg-primary-blue text-white py-2.5 rounded font-black cursor-pointer transition-colors"
            >
              Autentikasi Akun Dinas
            </button>
          </form>

          {/* Fast Switch User presets for frictionless testing */}
          <div className="border-t border-slate-150 pt-4 space-y-2 text-center text-xs">
            <span className="block text-[10px] text-slate-400 uppercase font-mono tracking-wider">
              Simulation Login Bypass
            </span>
            <div className="grid grid-cols-2 gap-2 text-[10px] font-bold">
              <button 
                onClick={() => {
                  setActiveUser(users.find(u => u.role === 'ADMIN') || users[0]);
                  setLoginEmail('');
                }}
                className="bg-purple-55 hover:bg-purple-200 text-purple-705 p-2 bg-purple-100 rounded border border-purple-205 cursor-pointer text-purple-800"
              >
                Login ADMIN
              </button>
              <button 
                onClick={() => {
                  setActiveUser(users.find(u => u.role === 'PETUGAS_GUDANG') || users[1]);
                  setLoginEmail('');
                }}
                className="bg-blue-50 hover:bg-blue-200 text-primary-navy p-2 rounded border border-blue-105 cursor-pointer"
              >
                Login GUDANG
              </button>
            </div>
          </div>

        </div>

        {/* Footer info line */}
        <div className="text-center text-[10px] text-slate-500 font-mono">
          RI DEPHUB HUBLA • HUBDAT • SISTEM INFORMASI PERSEDIAAN DISTRIK NAVIGASI PALEMBANG
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex overflow-hidden font-sans" id="applet-primary-layout">
      
      {/* Sidebar Navigation */}
      <aside className={`${sidebarOpen ? 'w-64' : 'w-0 overflow-hidden md:w-20'} bg-[#0F172A] flex flex-col border-r border-slate-700 shrink-0 select-none no-print transition-all duration-300`}>
        <div className="p-5 border-b border-slate-700 bg-[#1E293B]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-primary-blue rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-blue-500/20 shrink-0">
              ⚓
            </div>
            {sidebarOpen && (
              <div className="overflow-hidden">
                <h1 className="text-white font-bold text-xs leading-tight uppercase tracking-wider truncate">SIPB Navigasi</h1>
                <p className="text-blue-400 text-[9px] font-medium tracking-tight truncate">Palembang - TA {systemConfig.tahunAnggaranAktif}</p>
              </div>
            )}
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
          <div className="text-slate-500 text-[10px] font-bold uppercase tracking-widest px-3 mb-2">Menu Utama</div>
          
          {/* Dashboard */}
          <button
            onClick={() => { setActivePage('dashboard'); setSelectedRequestId(null); }}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors cursor-pointer text-xs font-semibold ${
              activePage === 'dashboard'
                ? 'bg-primary-blue/10 text-blue-400 rounded-lg border border-blue-500/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/40 border border-transparent'
            }`}
          >
            <LayoutDashboard className="h-5 h-5" />
            {sidebarOpen && <span>Dashboard Utama</span>}
          </button>

          <div className="h-4"></div>
          <div className="text-slate-500 text-[10px] font-bold uppercase tracking-widest px-3 mb-2">Data Master & Pagu</div>

          {[
            { id: 'barang', label: 'Master Inventaris', icon: Database },
            { id: 'rkkl', label: 'Ceiling RKKL Tahunan', icon: FileSpreadsheet }
          ].map(item => (
            <button
              key={item.id}
              onClick={() => { setActivePage(item.id); setSelectedRequestId(null); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors cursor-pointer text-xs font-semibold ${
                activePage.startsWith(item.id)
                  ? 'bg-primary-blue/10 text-blue-400 rounded-lg border border-blue-500/20'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/40 border border-transparent'
              }`}
            >
              <item.icon className="h-5 h-5" />
              {sidebarOpen && <span>{item.label}</span>}
            </button>
          ))}

          <div className="h-4"></div>
          <div className="text-slate-500 text-[10px] font-bold uppercase tracking-widest px-3 mb-2">Pergerakan Logistik</div>

          {[
            { id: 'masuk', label: 'Mutasi Keluar-Masuk', icon: ArrowLeftRight },
            { id: 'permintaan', label: 'Evaluasi Permintaan', icon: FileCheck },
            { id: 'monitoring', label: 'Kritis &amp; Pengadaan', icon: ShieldAlert }
          ].map(item => (
            <button
              key={item.id}
              onClick={() => { setActivePage(item.id); setSelectedRequestId(null); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors cursor-pointer text-xs font-semibold ${
                activePage.startsWith(item.id)
                  ? 'bg-primary-blue/10 text-blue-400 rounded-lg border border-blue-500/20'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/40 border border-transparent'
              }`}
            >
              <item.icon className="h-5 h-5" />
              {sidebarOpen && <span>{item.label}</span>}
            </button>
          ))}

          <div className="h-4"></div>
          <div className="text-slate-500 text-[10px] font-bold uppercase tracking-widest px-3 mb-2">Pelaporan &amp; Administrasi</div>

          {[
            { id: 'laporan', label: 'Print Laporan Hub', icon: FileText },
            { id: 'profil', label: 'Profil &amp; Konfigurasi', icon: Settings }
          ].map(item => (
            <button
              key={item.id}
              onClick={() => { setActivePage(item.id); setSelectedRequestId(null); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors cursor-pointer text-xs font-semibold ${
                activePage.startsWith(item.id)
                  ? 'bg-primary-blue/10 text-blue-400 rounded-lg border border-blue-500/20'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/40 border border-transparent'
              }`}
            >
              <item.icon className="h-5 h-5" />
              {sidebarOpen && <span>{item.label}</span>}
            </button>
          ))}
        </nav>

        {/* Sidebar bot lighthouse simulation */}
        {sidebarOpen && (
          <div className="p-4 mx-4 mb-4 bg-slate-950 rounded-lg border border-slate-800/80 text-center space-y-1.5 select-none shrink-0">
            <Compass className="h-8 w-8 text-amber-400 mx-auto animate-[spin_10s_linear_infinite]" />
            <div className="text-[10px] leading-tight">
              <strong className="text-white block font-mono">SBNP BEACON SIM</strong>
              <span className="text-slate-500">Palembang Channel Live</span>
            </div>
          </div>
        )}

        {/* Sidebar bottom Profile bar */}
        <div className="p-4 bg-[#1E293B] border-t border-slate-705 mt-auto shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-slate-500 text-white flex items-center justify-center text-xs font-bold leading-none shrink-0 uppercase">
              {activeUser.name.slice(0, 2)}
            </div>
            {sidebarOpen && (
              <div className="flex-1 overflow-hidden">
                <p className="text-[11px] text-white font-semibold truncate leading-none">{activeUser.name}</p>
                <p className="text-[9px] text-slate-400 truncate uppercase mt-1 tracking-wider leading-none">{activeUser.role.replace('_', ' ')}</p>
              </div>
            )}
            <button 
              onClick={() => setActiveUser(null)}
              className="p-1 text-slate-400 hover:text-red-400 transition-colors cursor-pointer"
              title="Keluar"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Header toolbar */}
        <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between shrink-0 select-none z-10 no-print">
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg text-slate-500 hover:text-slate-800 transition-colors mr-1 cursor-pointer"
              title="Menu Navigasi"
            >
              <Menu className="h-4 w-4" />
            </button>
            <span className="text-slate-350 text-slate-400 text-xs hidden sm:inline">🏠</span>
            <span className="text-slate-300 text-xs font-mono hidden sm:inline">/</span>
            <span className="text-slate-800 font-semibold font-display tracking-tight text-sm capitalize">
              {activePage === 'dashboard' ? 'Dashboard Monitoring' : activePage.replace('-', ' ')}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setActivePage('developer')}
              className="hidden md:flex items-center gap-1.5 bg-blue-50 hover:bg-blue-100 text-primary-blue text-xs font-bold py-1.5 px-3 rounded-lg uppercase tracking-wide cursor-pointer transition-colors"
            >
              <Compass className="h-4 w-4" />
              Blueprint Center
            </button>
            <div className="h-8 w-px bg-slate-200 hidden sm:block"></div>
            <div className="text-right">
              <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Status Sistem</p>
              <p className="text-xs text-emerald-500 font-semibold flex items-center justify-end gap-1.5">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span> Online & Sinkron
              </p>
            </div>
          </div>
        </header>

        {/* Dashboard Viewport */}
        <div className="flex-1 p-6 md:p-8 overflow-y-auto bg-[#F8FAFC]">
          {renderActivePage()}
        </div>

        {/* Footer */}
        <footer className="h-10 bg-white border-t border-slate-200 px-6 flex items-center justify-between text-[10px] text-slate-400 select-none shrink-0 no-print">
          <span>Kementerian Perhubungan RI • Distrik Navigasi Kelas I Palembang</span>
          <span>TA {systemConfig.tahunAnggaranAktif}</span>
        </footer>
      </main>

    </div>
  );
}
