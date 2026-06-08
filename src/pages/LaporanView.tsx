/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Printer, ArrowDownLeft, ArrowUpRight, FileSpreadsheet, 
  Layers, Hammer, Compass, CheckCircle2, ChevronRight, X, Calendar
} from 'lucide-react';
import { 
  Barang, KategoriBarang, SatuanBarang, InstalasiKerja, 
  BarangMasuk, BarangKeluar, PemakaianBulanan, PermintaanBarang, 
  RKKL, SaldoAwal, SystemConfig 
} from '../types';

interface LaporanViewProps {
  barangs: Barang[];
  kategoris: KategoriBarang[];
  satuans: SatuanBarang[];
  instalasis: InstalasiKerja[];
  barangMasuks: BarangMasuk[];
  barangKeluars: BarangKeluar[];
  pemakaianBulanans: PemakaianBulanan[];
  permintaans: PermintaanBarang[];
  rkkls: RKKL[];
  saldoAwals: SaldoAwal[];
  systemConfig: SystemConfig;
}

export default function LaporanView({
  barangs,
  kategoris,
  satuans,
  instalasis,
  barangMasuks,
  barangKeluars,
  pemakaianBulanans,
  permintaans,
  rkkls,
  saldoAwals,
  systemConfig
}: LaporanViewProps) {

  const [activeReport, setActiveReport] = useState<number>(1);
  const [filterYear, setFilterYear] = useState<number>(2026);
  const [filterInstalasi, setFilterInstalasi] = useState<string>('ALL');
  const [filterBarang, setFilterBarang] = useState<string>('ALL');

  // Print popup overview simulation
  const [showPrintPreview, setShowPrintPreview] = useState(false);

  const reportTypes = [
    { id: 1, label: 'Laporan Stok Barang', desc: 'Kartu ringkasan mutasi saldo stok akhir.' },
    { id: 2, label: 'Laporan Barang Masuk', desc: 'Silsilah penerimaan dari penyedia supplier.' },
    { id: 3, label: 'Laporan Barang Keluar', desc: 'Mutasi log barang keluar per unit.' },
    { id: 4, label: 'Laporan Pemakaian Barang', desc: 'Akumulasi jatah pemakaian instalasi bulanan.' },
    { id: 5, label: 'Laporan Permintaan Barang', desc: 'Log permohonan Nota Dinas dan keputusan.' },
    { id: 6, label: 'Laporan RKKL', desc: 'Realisasi anggaran kerja dan kuota per tahun.' },
    { id: 7, label: 'Laporan Pengadaan Barang', desc: 'Suku cadang kritis butuh pengadaan darurat.' }
  ];

  // Helper stock calculator 
  const getStock = (barangId: string) => {
    const sal = saldoAwals.find(s => s.barangId === barangId && s.tahun === filterYear)?.jumlah || 0;
    const mas = barangMasuks.filter(bm => bm.barangId === barangId).reduce((sum, item) => sum + item.jumlah, 0);
    const kel = barangKeluars.filter(bk => bk.barangId === barangId).reduce((sum, item) => sum + item.jumlah, 0);
    return sal + mas - kel;
  };

  const formatBulan = (bulan: number) => {
    const namaBulan = [
      'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
      'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];
    return namaBulan[bulan - 1] || 'Umum';
  };

  // Simulated Excel/PDF Download action
  const handleDownload = (format: 'EXCEL' | 'PDF') => {
    alert(`[KEMENTERIAN PERHUBUNGAN RI] Laporan telah berhasil diproses oleh Sistem dan siap diunduh dalam file extension .${format.toLowerCase()}!`);
  };

  return (
    <div className="space-y-6">
      {/* Selector layout Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        
        {/* Left selector card */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-2 h-fit">
          <span className="text-[10px] font-mono tracking-wider font-bold text-slate-400 block uppercase">
            PILIH JENIS LAPORAN DINAS
          </span>
          <div className="space-y-1">
            {reportTypes.map(r => (
              <button
                key={r.id}
                onClick={() => setActiveReport(r.id)}
                className={`w-full text-left p-3 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                  activeReport === r.id
                    ? 'bg-primary-navy text-white shadow-xs'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <div className="flex justify-between items-center">
                  <span>{r.label}</span>
                  <ChevronRight className="h-3 w-3 shrink-0" />
                </div>
                <span className={`block text-[10px] font-normal leading-snug mt-0.5 ${activeReport === r.id ? 'text-slate-300' : 'text-slate-400'}`}>
                  {r.desc}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Right view & Filters */}
        <div className="md:col-span-3 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between">
          
          {/* Header */}
          <div className="p-5 border-b border-slate-100 bg-slate-50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <span className="text-[10px] bg-sky-200 text-sky-850 font-bold px-2 py-0.5 rounded font-mono uppercase">
                REPORT MODULE
              </span>
              <h2 className="text-base font-bold text-slate-800 mt-1.5">
                {reportTypes.find(r => r.id === activeReport)?.label}
              </h2>
            </div>
            
            <div className="flex gap-2">
              <button 
                onClick={() => setShowPrintPreview(true)}
                className="bg-primary-blue hover:bg-primary-navy text-white text-xs font-bold py-2 px-4 rounded-lg flex items-center gap-1 cursor-pointer transition-all shadow-xs"
              >
                <Printer className="h-4 w-4" />
                Cetak Dokumen Resmi
              </button>
              <button 
                onClick={() => handleDownload('EXCEL')}
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2 px-4 rounded-lg flex items-center gap-1 cursor-pointer transition-all shadow-xs"
              >
                Unduh Excel
              </button>
            </div>
          </div>

          {/* Filters shelf */}
          <div className="p-4 bg-slate-100/50 border-b border-slate-150 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="space-y-1">
              <label className="font-bold text-slate-600">Tahun Anggaran:</label>
              <select 
                value={filterYear}
                onChange={e => setFilterYear(parseInt(e.target.value) || 2026)}
                className="w-full bg-white border border-slate-250 rounded p-1.5 font-mono"
              >
                <option value={2026}>2026 (Aktif)</option>
                <option value={2025}>2025</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-600">Instalasi Bidang:</label>
              <select 
                value={filterInstalasi}
                onChange={e => setFilterInstalasi(e.target.value)}
                className="w-full bg-white border border-slate-250 rounded p-1.5 uppercase font-mono"
              >
                <option value="ALL">SEMUA INSTALASI</option>
                {instalasis.map(i => <option key={i.id} value={i.id}>{i.nama}</option>)}
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-600">Saring Barang:</label>
              <select 
                value={filterBarang}
                onChange={e => setFilterBarang(e.target.value)}
                className="w-full bg-white border border-slate-250 rounded p-1.5 focus:ring-1"
              >
                <option value="ALL">SEMUA BARANG</option>
                {barangs.map(b => <option key={b.id} value={b.id}>{b.namaBarang}</option>)}
              </select>
            </div>
          </div>

          {/* Table display based on report index */}
          <div className="overflow-x-auto min-h-[300px]">
            {activeReport === 1 && (
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-150 text-[10px] text-slate-400 uppercase font-mono font-bold">
                    <th className="p-4 pl-6">Kode Barang</th>
                    <th className="p-4">Nama Suku Cadang</th>
                    <th className="p-4 text-center">Saldo Awal ({filterYear})</th>
                    <th className="p-4 text-center">Mutasi Masuk</th>
                    <th className="p-4 text-center">Mutasi Keluar</th>
                    <th className="p-4 text-right pr-6">Stok Sisa Akhir</th>
                  </tr>
                </thead>
                <tbody>
                  {barangs.filter(b => filterBarang === 'ALL' ? true : b.id === filterBarang).map(b => {
                    const sal = saldoAwals.find(s => s.barangId === b.id && s.tahun === filterYear)?.jumlah || 0;
                    const mas = barangMasuks.filter(bm => bm.barangId === b.id).reduce((sum, item) => sum + item.jumlah, 0);
                    const kel = barangKeluars.filter(bk => bk.barangId === b.id).reduce((sum, item) => sum + item.jumlah, 0);
                    const bal = sal + mas - kel;
                    return (
                      <tr key={b.id} className="border-b border-slate-100 hover:bg-slate-50">
                        <td className="p-4 pl-6 font-mono text-[10px] text-teal-605 text-slate-500 font-bold">{b.kodeBarang}</td>
                        <td className="p-4 font-bold text-slate-800">{b.namaBarang}</td>
                        <td className="p-4 text-center font-mono">{sal}</td>
                        <td className="p-4 text-center font-mono text-emerald-600 font-bold">+{mas}</td>
                        <td className="p-4 text-center font-mono text-rose-500 font-bold">-{kel}</td>
                        <td className="p-4 text-right font-mono font-black pr-6 text-slate-850">{bal} PCS</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}

            {activeReport === 2 && (
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-150 text-[10px] text-slate-400 uppercase font-mono font-bold">
                    <th className="p-4 pl-6">Tanggal Masuk</th>
                    <th className="p-4">Nomor Berkas BA</th>
                    <th className="p-4">Nama Suku Cadang</th>
                    <th className="p-4">Perusahaan Supplier</th>
                    <th className="p-4 text-right pr-6">Volume Masuk</th>
                  </tr>
                </thead>
                <tbody>
                  {barangMasuks
                    .filter(bm => filterBarang === 'ALL' ? true : bm.barangId === filterBarang)
                    .map(bm => {
                      const b = barangs.find(x => x.id === bm.barangId);
                      return (
                        <tr key={bm.id} className="border-b border-slate-100 hover:bg-slate-50">
                          <td className="p-4 pl-6 font-mono text-[10px] text-slate-500">{bm.tanggal}</td>
                          <td className="p-4 font-mono font-bold text-slate-705">{bm.noDokumen}</td>
                          <td className="p-4 font-bold text-slate-800">{b ? b.namaBarang : '-'}</td>
                          <td className="p-4 text-slate-505">{bm.supplier || 'Penyedia Navigasi PLG'}</td>
                          <td className="p-4 text-right font-mono font-black text-emerald-600 pr-6">+{bm.jumlah} PCS</td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            )}

            {activeReport === 3 && (
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-150 text-[10px] text-slate-400 uppercase font-mono font-bold">
                    <th className="p-4 pl-6">Tanggal Keluar</th>
                    <th className="p-4">Dokumen SPB / ND</th>
                    <th className="p-4">Nama Suku Cadang</th>
                    <th className="p-4">Bidang Penerima</th>
                    <th className="p-4 text-right pr-6">Volume Keluar</th>
                  </tr>
                </thead>
                <tbody>
                  {barangKeluars
                    .filter(bk => filterBarang === 'ALL' ? true : bk.barangId === filterBarang)
                    .filter(bk => filterInstalasi === 'ALL' ? true : bk.instalasiId === filterInstalasi)
                    .map(bk => {
                      const b = barangs.find(x => x.id === bk.barangId);
                      const inst = instalasis.find(x => x.id === bk.instalasiId);
                      return (
                        <tr key={bk.id} className="border-b border-slate-100 hover:bg-slate-50">
                          <td className="p-4 pl-6 font-mono text-[10px] text-slate-505">{bk.tanggal}</td>
                          <td className="p-4 font-mono font-bold text-slate-700">{bk.noDokumen}</td>
                          <td className="p-4 font-bold text-slate-800">{b ? b.namaBarang : '-'}</td>
                          <td className="p-4 font-bold text-slate-500">{inst ? inst.nama : 'SBNP'}</td>
                          <td className="p-4 text-right font-mono font-black text-rose-500 pr-6">-{bk.jumlah} PCS</td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            )}

            {activeReport === 4 && (
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-150 text-[10px] text-slate-400 uppercase font-mono font-bold">
                    <th className="p-4 pl-6">Periode Agenda</th>
                    <th className="p-4">Instalasi Kerja</th>
                    <th className="p-4">Nama Suku Cadang</th>
                    <th className="p-4 text-right pr-6">Diterbitkan Berjalan</th>
                  </tr>
                </thead>
                <tbody>
                  {pemakaianBulanans
                    .filter(pm => pm.tahun === filterYear)
                    .filter(pm => filterInstalasi === 'ALL' ? true : pm.instalasiId === filterInstalasi)
                    .filter(pm => filterBarang === 'ALL' ? true : pm.barangId === filterBarang)
                    .map(pm => {
                      const b = barangs.find(x => x.id === pm.barangId);
                      const inst = instalasis.find(x => x.id === pm.instalasiId);
                      return (
                        <tr key={pm.id} className="border-b border-slate-100 hover:bg-slate-50">
                          <td className="p-4 pl-6 font-bold">{formatBulan(pm.bulan)} {pm.tahun}</td>
                          <td className="p-4 text-primary-navy font-bold">{inst ? inst.nama : 'SBNP'}</td>
                          <td className="p-4 font-bold text-slate-700">{b ? b.namaBarang : '-'}</td>
                          <td className="p-4 text-right font-mono font-black text-slate-800 pr-6">{pm.jumlah} PCS</td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            )}

            {activeReport === 5 && (
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-150 text-[10px] text-slate-405 uppercase font-mono font-bold">
                    <th className="p-4 pl-6">Nota Dinas Dinas</th>
                    <th className="p-4">Pemohon</th>
                    <th className="p-4">Barang Suku Cadang</th>
                    <th className="p-4 text-center">Volume Diminta</th>
                    <th className="p-4 text-center">Volume Plafon</th>
                    <th className="p-4 text-right pr-6">Status Akhir</th>
                  </tr>
                </thead>
                <tbody>
                  {permintaans
                    .filter(p => filterInstalasi === 'ALL' ? true : p.instalasiId === filterInstalasi)
                    .filter(p => filterBarang === 'ALL' ? true : p.barangId === filterBarang)
                    .map(p => {
                      const b = barangs.find(x => x.id === p.barangId);
                      const inst = instalasis.find(x => x.id === p.instalasiId);
                      return (
                        <tr key={p.id} className="border-b border-slate-100 hover:bg-slate-50">
                          <td className="p-4 pl-6 font-mono font-bold text-slate-700">{p.noNotaDinas}</td>
                          <td className="p-4 text-xs font-bold text-slate-405">{inst ? inst.kode : '-'}</td>
                          <td className="p-4 font-bold text-slate-805">{b ? b.namaBarang : '-'}</td>
                          <td className="p-4 text-center font-mono font-bold text-slate-550">{p.jumlahDiminta}</td>
                          <td className="p-4 text-center font-mono font-bold text-emerald-700">{p.jumlahDisetujui}</td>
                          <td className="p-4 text-right pr-6 font-bold">
                            <span className={p.status === 'Disetujui' ? 'text-emerald-600' : p.status === 'Ditolak' ? 'text-rose-500' : 'text-amber-500 animate-pulse'}>
                              {p.status}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            )}

            {activeReport === 6 && (
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-150 text-[10px] text-slate-400 uppercase font-mono font-bold">
                    <th className="p-4 pl-6">Instalasi Kerja</th>
                    <th className="p-4">Plafon Suku Cadang RKKL</th>
                    <th className="p-4 text-center">Pagu Anggaran ({filterYear})</th>
                    <th className="p-4 text-center">Total Realisasi</th>
                    <th className="p-4 text-right pr-6">Sisa Kuota RKKL</th>
                  </tr>
                </thead>
                <tbody>
                  {rkkls
                    .filter(r => r.tahunAnggaran === filterYear)
                    .filter(r => filterInstalasi === 'ALL' ? true : r.instalasiId === filterInstalasi)
                    .filter(r => filterBarang === 'ALL' ? true : r.barangId === filterBarang)
                    .map(r => {
                      const inst = instalasis.find(x => x.id === r.instalasiId);
                      const b = barangs.find(x => x.id === r.barangId);
                      // Calculate usage
                      const used = pemakaianBulanans
                        .filter(pm => pm.barangId === r.barangId && pm.instalasiId === r.instalasiId && pm.tahun === filterYear)
                        .reduce((sum, item) => sum + item.jumlah, 0);
                      const sisa = r.jumlahKebutuhan - used;
                      return (
                        <tr key={r.id} className="border-b border-slate-100 hover:bg-slate-50">
                          <td className="p-4 pl-6 font-bold text-slate-805">{inst ? inst.nama : '-'}</td>
                          <td className="p-4 font-bold text-slate-700">{b ? b.namaBarang : '-'}</td>
                          <td className="p-4 text-center font-mono text-xs text-slate-800">{r.jumlahKebutuhan}</td>
                          <td className="p-4 text-center font-mono text-xs text-rose-500 font-bold">-{used}</td>
                          <td className={`p-4 text-right font-mono text-xs font-black pr-6 ${sisa <= 0 ? 'text-red-600' : 'text-slate-800'}`}>
                            {sisa} Unit
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            )}

            {activeReport === 7 && (
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-150 text-[10px] text-slate-400 uppercase font-mono font-bold">
                    <th className="p-4 pl-6">Kode Barang</th>
                    <th className="p-4">Suku Cadang Kritis</th>
                    <th className="p-4 text-center">Stok Akhir</th>
                    <th className="p-4 text-center">Threshold Minimum</th>
                    <th className="p-4 text-right pr-6">Kekurangan / Status</th>
                  </tr>
                </thead>
                <tbody>
                  {barangs.map(b => {
                    const st = getStock(b.id);
                    const isShort = st < systemConfig.thresholdHampirHabis;
                    if (!isShort) return null;
                    return (
                      <tr key={b.id} className="border-b border-slate-100 bg-red-50/20 hover:bg-red-50/40">
                        <td className="p-4 pl-6 font-mono font-bold text-red-650">{b.kodeBarang}</td>
                        <td className="p-4 font-bold text-slate-800">{b.namaBarang}</td>
                        <td className="p-4 text-center font-mono text-red-605 text-red-700 font-black">{st}</td>
                        <td className="p-4 text-center font-mono text-slate-500">{systemConfig.thresholdHampirHabis}</td>
                        <td className="p-4 text-right font-mono pr-6">
                          <span className="text-red-500 font-bold">
                            Perlu Pengadaan (-{systemConfig.thresholdHampirHabis - st})
                          </span>
                        </td>
                      </tr>
                    );
                  }).filter(Boolean)}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>

      {/* Official Government Printable Document Overlay */}
      {showPrintPreview && (
        <div className="fixed inset-0 bg-slate-900/70 overflow-y-auto flex justify-center p-4 z-50 backdrop-blur-md">
          <div className="bg-white max-w-4xl w-full p-10 border border-slate-350 shadow-2xl rounded-xl h-fit space-y-6 relative select-text" id="official-doc-printable">
            
            {/* Close button Overlay */}
            <button 
              onClick={() => setShowPrintPreview(false)}
              className="absolute right-5 top-5 bg-slate-100 hover:bg-slate-205 p-1.5 rounded-full text-slate-500 hover:text-slate-800 cursor-pointer no-print"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Official Kemenhub Kop Surat Letterhead */}
            <div className="border-b-4 border-double border-black pb-4 text-center space-y-1">
              <span className="block text-xs font-bold tracking-widest uppercase">
                KEMENTERIAN PERHUBUNGAN REPUBLIK INDONESIA
              </span>
              <span className="block text-sm font-semibold tracking-wide uppercase text-slate-850">
                DIREKTORAT JENDERAL PERHUBUNGAN LAUT
              </span>
              <span className="block text-base font-bold tracking-wider uppercase text-primary-navy font-display">
                {systemConfig.distrikNavigasi.toUpperCase()}
              </span>
              <span className="block text-[10px] text-slate-500 font-sans italic">
                Jalan Letkol Nur Amin No. 1, Boom Baru, Palembang • Telp: (0711) 712234 • Email: disnav.palembang@dephub.go.id
              </span>
            </div>

            {/* Document Title header details */}
            <div className="text-center space-y-1 pb-4">
              <h2 className="text-xs font-black uppercase text-slate-900 tracking-wider underline">
                LAPORAN MUTASI PERSIDIAAN BARANG GUDANG TAHUN ANGGARAN {filterYear}
              </h2>
              <span className="block text-[10px] text-slate-500 font-mono">
                No. Registrasi Sistem: REG/LOG-PLG/{filterYear}/00{activeReport}
              </span>
            </div>

            {/* Simulated Printed Table Content */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse border border-slate-400 text-[11px] font-sans">
                <thead>
                  <tr className="bg-slate-100 font-bold border-b border-slate-400">
                    <th className="p-2 border border-slate-400">Deskripsi Riwayat Logistik</th>
                    <th className="p-2 border border-slate-400 text-center">Tahun</th>
                    <th className="p-2 border border-slate-400 text-center">Kategori</th>
                    <th className="p-2 border border-slate-400 text-right">Ambang Kekurangan</th>
                  </tr>
                </thead>
                <tbody>
                  {barangs.slice(0, 7).map((b, i) => {
                    const st = getStock(b.id);
                    return (
                      <tr key={i} className="border-b border-slate-400">
                        <td className="p-2 border border-slate-400">
                          <strong>{b.namaBarang}</strong>
                          <span className="block text-[9px] text-slate-500 font-mono italic">{b.kodeBarang}</span>
                        </td>
                        <td className="p-2 border border-slate-400 text-center font-mono">{filterYear}</td>
                        <td className="p-2 border border-slate-400 text-center">SBNP Navigasi</td>
                        <td className="p-2 border border-slate-400 text-right font-mono font-bold">{st} Unit</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Document Footers and Signatures stamps */}
            <div className="grid grid-cols-2 pt-10 text-[11px] text-slate-800 leading-snug">
              <div>
                <span className="block font-sans italic text-slate-400">Bar-Code Validasi Keaslian Sistem:</span>
                <div className="mt-2 h-16 w-32 border border-slate-300 rounded flex items-center justify-center p-1 font-mono text-[9px] uppercase tracking-widest text-slate-400 select-none">
                  [QR VALIDATOR]
                </div>
              </div>

              <div className="space-y-1 text-right">
                <span className="block">Palembang, {new Date().toLocaleDateString('id-ID', {day: 'numeric', month: 'long', year: 'numeric'})}</span>
                <span className="block font-bold">Mewakili Kepala Subbagian Keuangan,</span>
                <div className="h-16 flex items-end justify-end justify-items-end pr-4">
                  {/* Digital Signature Simulated Badge */}
                  <span className="border-2 border-emerald-500 text-emerald-600 text-[8px] font-mono tracking-widest leading-none px-2 py-1 rotate-3 font-bold select-none uppercase block rounded">
                    DIGITALLY SIGNED VIA DEPHUB
                  </span>
                </div>
                <strong className="block underline text-slate-900 font-display">{systemConfig.kepalaKantor}</strong>
                <span className="block text-[10px] text-slate-505 font-mono">NIP: {systemConfig.nipKepalaKantor}</span>
              </div>
            </div>

            {/* Print Overlay Controls */}
            <div className="pt-6 border-t border-slate-100 flex justify-end gap-2 no-print">
              <button 
                onClick={() => window.print()}
                className="bg-primary-navy hover:bg-primary-blue text-white font-bold py-2 px-5 rounded-lg text-xs cursor-pointer shadow-sm"
              >
                Cetak Fisik Komputer
              </button>
              <button 
                onClick={() => setShowPrintPreview(false)}
                className="bg-slate-200 text-slate-800 font-bold py-2 px-4 rounded-lg text-xs cursor-pointer"
              >
                Tutup Jendela
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
