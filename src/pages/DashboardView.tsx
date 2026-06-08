/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Package, ArrowDownLeft, ArrowUpRight, FileSpreadsheet, 
  AlertTriangle, Clock, RefreshCw, Compass, ShieldAlert, Anchor
} from 'lucide-react';
import { 
  Barang, BarangMasuk, BarangKeluar, PermintaanBarang, SystemConfig 
} from '../types';

interface DashboardProps {
  barangs: Barang[];
  barangMasuks: BarangMasuk[];
  barangKeluars: BarangKeluar[];
  permintaans: PermintaanBarang[];
  systemConfig: SystemConfig;
  onNavigate: (page: string) => void;
  onClickVerify: (id: string) => void;
}

export default function DashboardView({
  barangs,
  barangMasuks,
  barangKeluars,
  permintaans,
  systemConfig,
  onNavigate,
  onClickVerify
}: DashboardProps) {

  // Calculate stats
  const totalBarang = barangs.length;
  const totalMasuk = barangMasuks.reduce((sum, item) => sum + item.jumlah, 0);
  const totalKeluar = barangKeluars.reduce((sum, item) => sum + item.jumlah, 0);
  
  // Calculate current stock levels
  const getStock = (barangId: string) => {
    const masuk = barangMasuks.filter(b => b.barangId === barangId).reduce((s, i) => s + i.jumlah, 0);
    const keluar = barangKeluars.filter(b => b.barangId === barangId).reduce((s, i) => s + i.jumlah, 0);
    return 15 + masuk - keluar; // Just dynamic simulated stock for visual feedback
  };

  const barangHampirHabis = barangs.filter(b => getStock(b.id) < systemConfig.thresholdHampirHabis);
  const demandMenunggu = permintaans.filter(p => p.status === 'Menunggu');
  
  // Recent transactions
  const formatTanggal = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  return (
    <div className="space-y-6">
      
      {/* Welcome Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-primary-navy via-primary-blue to-slate-900 text-white rounded-xl p-6 shadow-md border-b-4 border-blue-500">
        <div className="absolute right-0 top-0 bottom-0 opacity-10 flex items-center pr-12 pointer-events-none select-none">
          <Compass className="h-56 w-56 animate-[spin_40s_linear_infinite]" />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <Anchor className="h-4 w-4 text-amber-400" />
              <span className="text-[10px] font-bold tracking-wider uppercase bg-blue-500/20 text-blue-300 px-2.5 py-0.5 rounded-md border border-blue-500/30">
                Hubla RI - Sipil Navigasi
              </span>
            </div>
            <h1 className="text-2xl font-bold font-display tracking-tight text-white mb-1">
              SIPEG NAVIGASI PALEMBANG
            </h1>
            <p className="text-slate-300 text-xs max-w-xl">
              Portal monitor logistik, saldo Kerja RKKL, dan verifikasi jatah persediaan barang gudang. Melayani keandalan rambu suar perairan dan kapal negara navigasi di wilayah kerja Sumatera Bagian Selatan.
            </p>
          </div>
          <div className="bg-slate-800/80 p-3 rounded-lg border border-slate-700/50 backdrop-blur-sm self-stretch md:self-auto text-center flex flex-col justify-center min-w-[150px]">
            <span className="text-[10px] text-slate-400 uppercase tracking-widest font-mono">Tahun Anggaran</span>
            <span className="text-2xl font-black text-amber-400 font-display">{systemConfig.tahunAnggaranAktif}</span>
          </div>
        </div>
      </div>

      {/* Bento Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Stat Card 1: Total Items */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between shadow-sm min-h-[140px] hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
            <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Total Barang</p>
            <span className="p-1.5 bg-blue-50 text-blue-600 rounded-lg text-sm">📦</span>
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-800 font-display">{totalBarang}</h2>
            <button onClick={() => onNavigate('barang')} className="text-[10px] font-bold text-primary-blue hover:underline mt-1 inline-flex items-center gap-1 cursor-pointer">
              Kelola Inventaris &rarr;
            </button>
          </div>
        </div>

        {/* Stat Card 2: Total Received */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between shadow-sm min-h-[140px] hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
            <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Mutasi Masuk</p>
            <span className="p-1.5 bg-emerald-50 text-emerald-655 text-emerald-600 rounded-lg text-sm">📈</span>
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-800 font-display">{totalMasuk}</h2>
            <button onClick={() => onNavigate('masuk')} className="text-[10px] font-bold text-emerald-600 hover:underline mt-1 inline-flex items-center gap-1 cursor-pointer">
              Lihat Riwayat &rarr;
            </button>
          </div>
        </div>

        {/* Stat Card 3: Total Issued */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between shadow-sm min-h-[140px] hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
            <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Mutasi Keluar</p>
            <span className="p-1.5 bg-indigo-50 text-indigo-600 rounded-lg text-sm">📉</span>
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-800 font-display">{totalKeluar}</h2>
            <button onClick={() => onNavigate('keluar')} className="text-[10px] font-bold text-indigo-605 text-indigo-650 text-indigo-600 hover:underline mt-1 inline-flex items-center gap-1 cursor-pointer">
              Riwayat Pengeluaran &rarr;
            </button>
          </div>
        </div>

        {/* Stat Card 4: Critical Items with solid warning border */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between shadow-sm min-h-[140px] hover:shadow-md transition-shadow border-l-4 border-l-red-500">
          <div className="flex justify-between items-start">
            <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Item Kritis</p>
            <span className="p-1.5 bg-red-50 text-red-600 rounded-lg text-sm">⚠️</span>
          </div>
          <div>
            <h2 className={`text-2xl font-black font-display ${barangHampirHabis.length > 0 ? 'text-red-650 text-red-600 animate-pulse' : 'text-slate-800'}`}>
              {barangHampirHabis.length} SKU
            </h2>
            <button onClick={() => onNavigate('monitoring')} className="text-[10px] font-bold text-red-500 hover:underline mt-1 inline-flex items-center gap-1 cursor-pointer">
              Suku Cadang Kritis &rarr;
            </button>
          </div>
        </div>

      </div>

      {/* Main Charts & Pagu Allocation Bento Block */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Visualisasi Trafik Jurnal (SVG bar chart) */}
        <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-slate-700 text-sm flex items-center gap-2">
              <span className="w-1.5 h-4 bg-primary-blue rounded-xs animate-pulse"></span>
              Visualisasi Mutasi Semester Ini
            </h3>
            <div className="flex gap-4 text-[10px] font-mono">
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded bg-emerald-500 block"></span>Masuk</span>
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded bg-primary-blue block"></span>Keluar</span>
            </div>
          </div>
          <div className="flex-1 p-6 flex flex-col justify-around">
            <div className="h-44 relative flex items-end justify-around pt-6 bg-slate-55 bg-slate-50 rounded-lg px-4 border border-slate-200">
              {/* Chart Grid Lines */}
              <div className="absolute inset-x-0 top-0 bottom-0 flex flex-col justify-between pointer-events-none p-4 py-8">
                <div className="border-t border-slate-200/50 w-full"></div>
                <div className="border-t border-slate-200/50 w-full"></div>
                <div className="border-t border-slate-200/50 w-full"></div>
              </div>

              {/* Bars representation */}
              {[
                { m: 'Jan', in: 15, out: 8 },
                { m: 'Feb', in: 45, out: 12 },
                { m: 'Mar', in: 25, out: 30 },
                { m: 'Apr', in: 55, out: 35 },
                { m: 'Mei', in: 30, out: 20 },
                { m: 'Jun', in: 20, out: 25 },
              ].map((d, idx) => (
                <div key={idx} className="flex flex-col items-center gap-2 z-10 w-12">
                  <div className="flex items-end gap-1 h-28 w-full justify-center">
                    {/* Incoming bar */}
                    <div 
                      title={`Masuk: ${d.in}`}
                      style={{ height: `${(d.in / 60) * 100}%` }}
                      className="w-3 bg-emerald-500 rounded-t-xs hover:opacity-85 transition-all cursor-help"
                    ></div>
                    {/* Outgoing bar */}
                    <div 
                      title={`Keluar: ${d.out}`}
                      style={{ height: `${(d.out / 60) * 100}%` }}
                      className="w-3 bg-primary-blue rounded-t-xs hover:opacity-85 transition-all cursor-help"
                    ></div>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-slate-400 block">{d.m}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Pagu/Ceiling Tracker Panel */}
        <div className="lg:col-span-4 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-5 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-700 flex items-center gap-2">
              <span className="w-1.5 h-4 bg-blue-600 rounded-xs"></span>
              Pemakaian jatah RKKL
            </h3>
          </div>
          <div className="flex-1 p-5 space-y-4">
            {[
              { name: 'SBNP (Suar Navigasi)', used: 215, limit: 250, color: 'bg-blue-600' },
              { name: 'Armada & Kapal Negara', used: 1250, limit: 2050, color: 'bg-emerald-600' },
              { name: 'Telkompel (Radio)', used: 18, limit: 30, color: 'bg-amber-500' },
              { name: 'VTS (Tracking Kapal)', used: 4, limit: 12, color: 'bg-purple-600' },
              { name: 'Pengamatan Laut', used: 45, limit: 100, color: 'bg-indigo-600' }
            ].map((inst, idx) => {
              const percent = Math.round((inst.used / inst.limit) * 100);
              return (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between text-[11px] font-medium text-slate-500">
                    <span className="truncate max-w-[155px] font-bold text-slate-700">{inst.name}</span>
                    <span className="font-mono text-[9px] font-bold text-slate-500">{inst.used}/{inst.limit} ({percent}%)</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div 
                      style={{ width: `${percent}%` }}
                      className={`h-full rounded-full ${inst.color}`}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Middle Alerts Notification Banner */}
      {demandMenunggu.length > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-xs">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-amber-100 rounded-lg mt-0.5">
              <Clock className="h-5 w-5 text-amber-600 animate-pulse" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-amber-900">Antrean Permintaan Menunggu Persetujuan Anda!</h4>
              <p className="text-[11px] text-amber-700 max-w-2xl mt-0.5">
                Terdapat <strong>{demandMenunggu.length} pengajuan Nota Dinas</strong> dari stasiun kerja instalasi yang memerlukan verifikasi kelayakan pagu RKKL tahunan dan sisa saldo gudang.
              </p>
            </div>
          </div>
          <button 
            onClick={() => onNavigate('permintaan')} 
            className="bg-amber-500 hover:bg-amber-600 text-slate-900 border border-amber-400 hover:border-amber-500 px-4 py-2 rounded-lg text-xs font-bold cursor-pointer transition-all shrink-0 shadow-xs"
          >
            Evaluasi Sekarang &rarr;
          </button>
        </div>
      )}

      {/* Grid of Bottom summaries */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Waiting Requests Panel */}
        <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="px-6 py-4.5 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
             <h3 className="font-bold text-slate-700 text-sm">Permintaan Barang Terbaru (Nota Dinas)</h3>
             <span onClick={() => onNavigate('permintaan')} className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md cursor-pointer hover:bg-blue-100">
               Lihat Semua &rarr;
             </span>
          </div>
          <div className="p-5 space-y-3 flex-1">
            {demandMenunggu.length === 0 ? (
              <div className="py-12 text-center text-xs text-slate-400 font-medium">
                Tidak ada antrean pengajuan yang menunggu evaluasi saat ini.
              </div>
            ) : (
              demandMenunggu.slice(0, 3).map((item) => {
                const itemBarang = barangs.find(b => b.id === item.barangId);
                return (
                  <div key={item.id} className="p-3.5 bg-slate-50 hover:bg-slate-100/60 rounded-lg border border-slate-150 flex justify-between items-center gap-4 transition-colors">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] bg-blue-50 text-blue-650 text-blue-600 font-bold px-2 py-0.5 rounded font-mono border border-blue-105">
                          {item.instalasiId.replace('inst-', 'INST-')}
                        </span>
                        <span className="text-slate-500 font-mono text-[10px] truncate max-w-[150px]">{item.noNotaDinas}</span>
                      </div>
                      <span className="block text-xs font-bold text-slate-800">
                        {itemBarang ? itemBarang.namaBarang : 'Barang Terhapus'}
                      </span>
                      <span className="block text-[10px] text-slate-500">
                        Diajukan: {formatTanggal(item.tanggal)} • Jumlah: <strong className="text-slate-700">{item.jumlahDiminta} Unit</strong>
                      </span>
                    </div>
                    <button 
                      onClick={() => onClickVerify(item.id)}
                      className="bg-[#0F172A] hover:bg-blue-600 text-white text-[11px] py-1.5 px-3 rounded-lg font-bold cursor-pointer transition-colors shrink-0"
                    >
                      Evaluasi
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Radar Decoration alarm component - Dark Bento Theme */}
        <div className="lg:col-span-4 bg-[#0F172A] rounded-xl shadow-xl p-6 relative overflow-hidden flex flex-col min-h-[300px]">
          
          {/* Radar Line Decoration */}
          <div className="absolute -right-8 -bottom-8 w-40 h-40 border border-blue-500/10 rounded-full flex items-center justify-center opacity-30 select-none pointer-events-none">
            <div className="w-24 h-24 border border-blue-500/5 rounded-full"></div>
            <div className="absolute w-20 h-[1.5px] bg-blue-500/20 rotate-45 origin-left left-1/2"></div>
          </div>

          <h3 className="text-white font-bold text-xs mb-4 tracking-wide uppercase flex items-center gap-2 relative z-10">
            <span className="text-blue-400">📡</span> Deteksi Kekurangan Stok
          </h3>
          
          <div className="space-y-3 relative z-10 flex-1 overflow-y-auto max-h-[190px] pr-1">
            {barangHampirHabis.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-500">
                Log aman. Semua stok di atas ambang threshold kritis.
              </div>
            ) : (
              barangHampirHabis.slice(0, 2).map((item) => {
                const stock = getStock(item.id);
                return (
                  <div key={item.id} className="bg-slate-800/40 p-4 rounded-lg border border-slate-700">
                    <p className="text-slate-405 text-slate-400 text-[10px] font-bold uppercase tracking-wide truncate">Barang: {item.namaBarang}</p>
                    <div className="flex items-end gap-2 mt-1">
                      <span className="text-red-450 text-red-400 font-bold text-lg font-mono">{stock} Unit</span>
                      <span className="text-[10px] text-slate-500 mb-0.5">Batas: {systemConfig.thresholdHampirHabis} PCS</span>
                    </div>
                    <div className="mt-2 text-center text-[10px] font-bold text-red-500 border border-red-500/20 rounded py-1 bg-red-500/5">
                      STATUS: PERLU PENGADAAN
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <button 
            onClick={() => onNavigate('monitoring')}
            className="mt-4 w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer text-center tracking-wider relative z-10"
          >
            BUAT USULAN PENGADAAN
          </button>
        </div>

      </div>

    </div>
  );
}
