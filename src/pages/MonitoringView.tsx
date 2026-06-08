/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  BarChart, Package, ShieldAlert, ShoppingBag, Plus, 
  Settings, RefreshCw, CheckCircle2, ChevronRight, HelpCircle
} from 'lucide-react';
import { 
  Barang, SaldoAwal, BarangMasuk, BarangKeluar, SystemConfig 
} from '../types';

interface MonitoringViewProps {
  barangs: Barang[];
  saldoAwals: SaldoAwal[];
  barangMasuks: BarangMasuk[];
  barangKeluars: BarangKeluar[];
  systemConfig: SystemConfig;
  onSimulateProcure: (barangId: string, quantity: number) => void;
}

export default function MonitoringView({
  barangs,
  saldoAwals,
  barangMasuks,
  barangKeluars,
  systemConfig,
  onSimulateProcure
}: MonitoringViewProps) {

  const [activeSubTab, setActiveSubTab] = useState<'stok' | 'kekurangan'>('stok');
  const [procureItem, setProcureItem] = useState<string | null>(null);
  const [procureQty, setProcureQty] = useState(50);

  // Core stock dynamic calculation
  const getStockReport = (item: Barang) => {
    const sal = saldoAwals.find(s => s.barangId === item.id && s.tahun === systemConfig.tahunAnggaranAktif)?.jumlah || 0;
    const mas = barangMasuks.filter(bm => bm.barangId === item.id).reduce((sum, item) => sum + item.jumlah, 0);
    const kel = barangKeluars.filter(bk => bk.barangId === item.id).reduce((sum, item) => sum + item.jumlah, 0);
    const stokAkhir = sal + mas - kel;
    
    let label = 'Aman';
    let labelColor = 'bg-emerald-50 text-emerald-700 border-emerald-100';

    if (stokAkhir <= 0) {
      label = 'Kosong';
      labelColor = 'bg-red-50 text-red-700 border-red-150';
    } else if (stokAkhir < systemConfig.thresholdHampirHabis) {
      label = 'Kritis';
      labelColor = 'bg-amber-50 text-amber-700 border-amber-100';
    }

    return {
      saldoAwal: sal,
      totalMasuk: mas,
      totalKeluar: kel,
      stokAkhir,
      label,
      labelColor
    };
  };

  // Compile detailed list
  const reports = barangs.map(b => {
    return {
      barang: b,
      ...getStockReport(b)
    };
  });

  // Shortage items are those where stokAkhir < threshold OR we have approved requests that exceed stock
  // For standard trigger, list items with label empty / kritis
  const shortageItems = reports.filter(r => r.stokAkhir < systemConfig.thresholdHampirHabis);

  const handleProcureClick = (barangId: string) => {
    setProcureItem(barangId);
    setProcureQty(50);
  };

  const handleConfirmProcure = (e: React.FormEvent) => {
    e.preventDefault();
    if (!procureItem || procureQty <= 0) return;
    
    onSimulateProcure(procureItem, procureQty);
    setProcureItem(null);
  };

  return (
    <div className="space-y-6">
      {/* Subtab selections */}
      <div className="bg-white border border-slate-200 rounded-xl p-2 flex flex-wrap gap-1 shadow-xs">
        <button
          onClick={() => setActiveSubTab('stok')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
            activeSubTab === 'stok' 
              ? 'bg-primary-navy text-white shadow-sm'
              : 'text-slate-655 text-slate-505 hover:bg-slate-105 hover:text-slate-800'
          }`}
        >
          <Package className="h-4 w-4" />
          Page 15: Monitoring Stok Fisik Gudang
        </button>
        <button
          onClick={() => setActiveSubTab('kekurangan')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
            activeSubTab === 'kekurangan' 
              ? 'bg-primary-navy text-white shadow-sm'
              : 'text-slate-655 text-slate-505 hover:bg-slate-105 hover:text-slate-855'
          }`}
        >
          <ShieldAlert className="h-4 w-4" />
          Page 16: Deteksi Kekurangan Stok (Perlu Pengadaan)
        </button>
      </div>

      {activeSubTab === 'stok' ? (
        <div className="bg-white rounded-xl border border-slate-201 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-gradient-to-r from-primary-navy to-slate-900 text-white">
            <div>
              <h2 className="text-base font-bold text-white">Laporan Monitoring Saldo Stok Akhir</h2>
              <p className="text-[11px] text-slate-250">Formulasi Logis: Stok Akhir = Saldo Awal + Barang Masuk - Barang Keluar.</p>
            </div>
            <span className="text-xs bg-slate-800 border border-slate-700 p-1.5 rounded-lg font-mono text-amber-400">
              Threshold Limit: &lt; {systemConfig.thresholdHampirHabis} Unit
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-[11px] font-sans text-slate-400 uppercase tracking-widest font-bold">
                  <th className="p-4 pl-6">Deskripsi Barang</th>
                  <th className="p-4 text-center">Saldo Awal</th>
                  <th className="p-4 text-center">Total Masuk (+)</th>
                  <th className="p-4 text-center">Total Keluar (-)</th>
                  <th className="p-4 text-center">Stok Akhir</th>
                  <th className="p-4 text-center">Indeks Kondisi</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((r, i) => (
                  <tr key={i} className="border-b border-slate-105 hover:bg-slate-50/40">
                    <td className="p-4 pl-6">
                      <strong className="text-xs text-slate-800 block">{r.barang.namaBarang}</strong>
                      <span className="text-[10px] text-teal-600 font-mono mt-0.5 block">{r.barang.kodeBarang}</span>
                    </td>
                    <td className="p-4 text-center font-mono text-xs text-slate-500">{r.saldoAwal}</td>
                    <td className="p-4 text-center font-mono text-xs text-emerald-600 font-bold">+{r.totalMasuk}</td>
                    <td className="p-4 text-center font-mono text-xs text-rose-500 font-bold">-{r.totalKeluar}</td>
                    <td className="p-4 text-center font-mono text-xs font-black text-slate-800">{r.stokAkhir}</td>
                    <td className="p-4 text-center">
                      <span className={`text-[10px] px-2.5 py-1 rounded-full font-bold border ${r.labelColor}`}>
                        {r.label}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Detailed Procurement Warning board */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-slate-100 bg-red-600 text-white">
              <h2 className="text-base font-bold">Dashboard Deteksi &amp; List Barang Kekurangan Stok</h2>
              <p className="text-[11px] text-red-101">Secara mandiri menghitung item-item yang bersisa di bawah batas aman untuk diajukan proses pengadaan.</p>
            </div>

            {shortageItems.length === 0 ? (
              <div className="p-12 text-center text-slate-500">
                <CheckCircle2 className="h-12 w-12 text-emerald-500 mx-auto mb-3 animate-ping" />
                <h4 className="text-xs font-bold text-slate-700">Kondisi Persediaan Aman</h4>
                <p className="text-xs text-slate-400 mt-1">Seluruh rantai pasokan logistik saat ini berada di atas ambang batas kritis aman.</p>
              </div>
            ) : (
              <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                {shortageItems.map((r, i) => {
                  const defect = systemConfig.thresholdHampirHabis - r.stokAkhir;
                  return (
                    <div key={i} className="p-5 rounded-xl border border-red-100 bg-red-50/50 flex flex-col justify-between space-y-3 shadow-xs">
                      <div className="space-y-1">
                        <span className="text-[9px] bg-red-200/60 text-red-700 font-mono font-bold px-1.5 py-0.5 rounded uppercase">
                          Suku Cadang Kritis / Perlu Pengadaan
                        </span>
                        <h4 className="text-xs font-black text-slate-800 mt-2 leading-tight">
                          {r.barang.namaBarang}
                        </h4>
                        <span className="text-[10px] text-slate-400 block font-mono">Kode: {r.barang.kodeBarang}</span>
                      </div>

                      <div className="grid grid-cols-3 gap-2 text-center py-2 border-t border-b border-red-100 font-mono">
                        <div className="bg-white p-2 rounded border border-red-50">
                          <span className="text-[10px] text-slate-400 block uppercase">Stok Sisa</span>
                          <strong className="text-sm text-red-650 block text-red-600">{r.stokAkhir}</strong>
                        </div>
                        <div className="bg-white p-2 rounded border border-red-50">
                          <span className="text-[10px] text-slate-400 block uppercase">Batas Aman</span>
                          <strong className="text-sm text-slate-700 block">{systemConfig.thresholdHampirHabis}</strong>
                        </div>
                        <div className="bg-white p-2 rounded border border-red-50">
                          <span className="text-[10px] text-slate-400 block uppercase">Defisit</span>
                          <strong className="text-sm text-amber-505 block text-amber-605 text-red-600 font-bold">-{defect}</strong>
                        </div>
                      </div>

                      <div className="flex justify-between items-center pt-2">
                        <span className="text-[11px] font-bold text-red-700">Status: Perlu Pengadaan</span>
                        <button
                          onClick={() => handleProcureClick(r.barang.id)}
                          className="bg-primary-navy hover:bg-primary-blue text-white text-xs font-bold py-1.5 px-3.5 rounded-lg flex items-center gap-1 cursor-pointer transition-all shadow-xs"
                        >
                          <ShoppingBag className="h-3.5 w-3.5" /> Pengadaan Darurat
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Form Modal simulation replenishment overlay matches standard specs */}
          {procureItem && (
            <div className="fixed inset-0 bg-slate-900/60 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
              <form onSubmit={handleConfirmProcure} className="bg-white rounded-xl border border-slate-350 shadow-2xl p-6 max-w-sm w-full space-y-4">
                <div className="pb-3 border-b border-slate-100">
                  <h3 className="text-sm font-bold text-slate-800">Gudang - Pengadaan Darurat</h3>
                  <p className="text-[11px] text-slate-400 leading-snug">
                    Simulasikan pasokan pengadaan barang dari supplier mitra untuk mengamankan limit stok perairan.
                  </p>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 block">Nama Suku Cadang</label>
                  <strong className="text-xs text-primary-navy block">
                    {barangs.find(b => b.id === procureItem)?.namaBarang}
                  </strong>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-705 block">Jumlah Kuantitas Pengadaan (Volume)</label>
                  <input
                    type="number"
                    min={1}
                    value={procureQty}
                    onChange={e => setProcureQty(parseInt(e.target.value) || 50)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-xs font-semibold font-mono"
                    required
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setProcureItem(null)}
                    className="px-4 py-2 bg-slate-200 text-slate-800 text-xs font-bold rounded-lg cursor-pointer"
                  >
                    Batalkan
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-emerald-600 text-white text-xs font-bold rounded-lg cursor-pointer shadow-sm hover:bg-emerald-700"
                  >
                    Konfirmasi Pasokan
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
