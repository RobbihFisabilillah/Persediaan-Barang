/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  FileCode, Database, Code, ShieldCheck, 
  Map, Lightbulb, Copy, Check, FileText, Info
} from 'lucide-react';

export default function DeveloperCenter() {
  const [activeTab, setActiveTab] = useState<'analisis' | 'schema' | 'models' | 'controllers' | 'routes' | 'roadmap'>('analisis');
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const handleCopy = (text: string, sectionId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(sectionId);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const codeSnippets = {
    migrations: `<?php

use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

/*
================================================================================
MIGRATION 1: Kategori Barang
================================================================================
*/
Schema::create('kategori_barang', function (Blueprint $table) {
    $table->id();
    $table->string('nama', 100);
    $table->string('kode_prefix', 10)->unique();
    $table->text('deskripsi')->nullable();
    $table->timestamps();
});

/*
================================================================================
MIGRATION 2: Satuan Barang
================================================================================
*/
Schema::create('satuan_barang', function (Blueprint $table) {
    $table->id();
    $table->string('nama', 50);
    $table->string('singkatan', 10)->unique();
    $table->timestamps();
});

/*
================================================================================
MIGRATION 3: Instalasi Kerja
================================================================================
*/
Schema::create('instalasi_kerja', function (Blueprint $table) {
    $table->id();
    $table->string('nama', 100);
    $table->string('kode', 20)->unique(); // SBNP, Armada, Pengamatan Laut, Telkompel, VTS
    $table->string('kepala_instalasi', 150);
    $table->string('nip_kepala', 30);
    $table->timestamps();
});

/*
================================================================================
MIGRATION 4: Barang (Master)
================================================================================
*/
Schema::create('barang', function (Blueprint $table) {
    $table->id();
    $table->string('kode_barang', 50)->unique();
    $table->string('nama_barang', 200);
    $table->foreignId('kategori_id')->constrained('kategori_barang')->onDelete('restrict');
    $table->foreignId('satuan_id')->constrained('satuan_barang')->onDelete('restrict');
    $table->text('keterangan')->nullable();
    $table->enum('status_aktif', ['Aktif', 'Nonaktif'])->default('Aktif');
    $table->timestamps();
});

/*
================================================================================
MIGRATION 5: RKKL Tahunan (Rencana Kerja & Kebutuhan Barang)
================================================================================
*/
Schema::create('rkkl_tahunan', function (Blueprint $table) {
    $table->id();
    $table->integer('tahun_anggaran');
    $table->foreignId('instalasi_id')->constrained('instalasi_kerja')->onDelete('cascade');
    $table->foreignId('barang_id')->constrained('barang')->onDelete('cascade');
    $table->integer('jumlah_kebutuhan');
    $table->timestamps();
    
    // Unique constraint: Satu barang per instalasi per tahun anggaran
    $table->unique(['tahun_anggaran', 'instalasi_id', 'barang_id'], 'uniq_rkkl_idx');
});

/*
================================================================================
MIGRATION 6: Saldo Awal (Stok Awal Tahun sebelumnya)
================================================================================
*/
Schema::create('saldo_awal', function (Blueprint $table) {
    $table->id();
    $table->integer('tahun');
    $table->foreignId('barang_id')->constrained('barang')->onDelete('cascade');
    $table->integer('jumlah')->default(0);
    $table->timestamps();
    
    $table->unique(['tahun', 'barang_id']);
});

/*
================================================================================
MIGRATION 7: Pemakaian Bulanan (Monitoring Jurnal Realisasi)
================================================================================
*/
Schema::create('pemakaian_bulanan', function (Blueprint $table) {
    $table->id();
    $table->integer('bulan'); // 1 s.d. 12
    $table->integer('tahun');
    $table->foreignId('instalasi_id')->constrained('instalasi_kerja')->onDelete('cascade');
    $table->foreignId('barang_id')->constrained('barang')->onDelete('cascade');
    $table->integer('jumlah')->default(0);
    $table->timestamps();
});

/*
================================================================================
MIGRATION 8: Permintaan Barang (Nota Dinas Flow)
================================================================================
*/
Schema::create('permintaan_barang', function (Blueprint $table) {
    $table->id();
    $table->string('no_nota_dinas', 100);
    $table->date('tanggal');
    $table->foreignId('instalasi_id')->constrained('instalasi_kerja')->onDelete('cascade');
    $table->foreignId('barang_id')->constrained('barang')->onDelete('cascade');
    $table->integer('jumlah_diminta');
    $table->integer('jumlah_disetujui')->default(0);
    $table->enum('status', ['Menunggu', 'Disetujui', 'Ditolak'])->default('Menunggu');
    $table->text('keterangan_evaluasi')->nullable();
    $table->date('tanggal_verifikasi')->nullable();
    $table->unsignedBigInteger('verified_by')->nullable(); // FK to users table
    $table->timestamps();
});

/*
================================================================================
MIGRATION 9: Jurnal Kartu Stok (Barang Masuk)
================================================================================
*/
Schema::create('barang_masuk', function (Blueprint $table) {
    $table->id();
    $table->date('tanggal');
    $table->string('no_dokumen', 100);
    $table->foreignId('barang_id')->constrained('barang')->onDelete('restrict');
    $table->integer('jumlah');
    $table->string('supplier', 150)->nullable();
    $table->timestamps();
});

/*
================================================================================
MIGRATION 10: Jurnal Kartu Stok (Barang Keluar)
================================================================================
*/
Schema::create('barang_keluar', function (Blueprint $table) {
    $table->id();
    $table->date('tanggal');
    $table->string('no_dokumen', 100); // mengacu pada SPB / Nota Dinas disetujui
    $table->foreignId('barang_id')->constrained('barang')->onDelete('restrict');
    $table->integer('jumlah');
    $table->foreignId('instalasi_id')->constrained('instalasi_kerja')->onDelete('cascade');
    $table->timestamps();
});`,

    models: `<?php

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Model;
use Illuminate\\Database\\Eloquent\\Relations\\BelongsTo;
use Illuminate\\Database\\Eloquent\\Relations\\HasMany;

/*
================================================================================
MODEL 1: Barang
================================================================================
*/
class Barang extends Model
{
    protected $table = 'barang';
    protected $fillable = ['kode_barang', 'nama_barang', 'kategori_id', 'satuan_id', 'keterangan', 'status_aktif'];

    public function kategori(): BelongsTo
    {
        return $this->belongsTo(KategoriBarang::class, 'kategori_id');
    }

    public function satuan(): BelongsTo
    {
        return $this->belongsTo(SatuanBarang::class, 'satuan_id');
    }

    public function rkkls(): HasMany
    {
        return $this->hasMany(RkklTahunan::class, 'barang_id');
    }

    public function saldoAwals(): HasMany
    {
        return $this->hasMany(SaldoAwal::class, 'barang_id');
    }

    public function barangMasuks(): HasMany
    {
        return $this->hasMany(BarangMasuk::class, 'barang_id');
    }

    public function barangKeluars(): HasMany
    {
        return $this->hasMany(BarangKeluar::class, 'barang_id');
    }

    /**
     * Hitung Stok Akumulasi (Fungsi Inti)
     */
    public function getStokAkhirAttribute(): int
    {
        $tahun = date('Y');
        
        $saldoAwal = $this->saldoAwals()->where('tahun', $tahun)->value('jumlah') ?? 0;
        $totalMasuk = $this->barangMasuks()->sum('jumlah');
        $totalKeluar = $this->barangKeluars()->sum('jumlah');
        
        return $saldoAwal + $totalMasuk - $totalKeluar;
    }
}

/*
================================================================================
MODEL 2: RKKL Tahunan (Rencana Kerja & Kebutuhan Jatah)
================================================================================
*/
class RkklTahunan extends Model
{
    protected $table = 'rkkl_tahunan';
    protected $fillable = ['tahun_anggaran', 'instalasi_id', 'barang_id', 'jumlah_kebutuhan'];

    public function instalasi(): BelongsTo
    {
        return $this->belongsTo(InstalasiKerja::class, 'instalasi_id');
    }

    public function barang(): BelongsTo
    {
        return $this->belongsTo(Barang::class, 'barang_id');
    }
}

/*
================================================================================
MODEL 3: Permintaan Barang (Nota Dinas Evaluator)
================================================================================
*/
class PermintaanBarang extends Model
{
    protected $table = 'permintaan_barang';
    protected $fillable = [
        'no_nota_dinas', 'tanggal', 'instalasi_id', 'barang_id', 
        'jumlah_diminta', 'jumlah_disetujui', 'status', 
        'keterangan_evaluasi', 'tanggal_verifikasi', 'verified_by'
    ];

    public function instalasi(): BelongsTo
    {
        return $this->belongsTo(InstalasiKerja::class, 'instalasi_id');
    }

    public function barang(): BelongsTo
    {
        return $this->belongsTo(Barang::class, 'barang_id');
    }

    public function verifikator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'verified_by');
    }
}`,

    controllers: `<?php

namespace App\\Http\\Controllers;

use App\\Models\\Barang;
use App\\Models\\PermintaanBarang;
use App\\Models\\RkklTahunan;
use App\\Models\\PemakaianBulanan;
use App\\Models\\BarangKeluar;
use Illuminate\\Http\\Request;
use Illuminate\\Support\\Facades\\DB;
use Illuminate\\Support\\Facades\\Auth;

class PermintaanBarangController extends Controller
{
    /**
     * Tampilkan evaluasi permintaan barang
     */
    public function showVerificationForm($id)
    {
        $permintaan = PermintaanBarang::with(['barang', 'instalasi'])->findOrFail($id);
        $barang = $permintaan->barang;
        $tahun = date('Y', strtotime($permintaan->tanggal));

        // 1. Dapatkan RKKL Tahunan jatah untuk instalasi ini
        $rkkl = RkklTahunan::where('tahun_anggaran', $tahun)
            ->where('instalasi_id', $permintaan->instalasi_id)
            ->where('barang_id', $permintaan->barang_id)
            ->first();

        $jatahTahunan = $rkkl ? $rkkl->jumlah_kebutuhan : 0;

        // 2. Total Pemakaian Berjalan selama tahun anggaran berjalan (oleh instalasi yang sama)
        $totalPemakaianBerjalan = PemakaianBulanan::where('tahun', $tahun)
            ->where('instalasi_id', $permintaan->instalasi_id)
            ->where('barang_id', $permintaan->barang_id)
            ->sum('jumlah');

        // 3. Hitung Sisa Jatah Berjalan
        $sisaJatahTahunan = $jatahTahunan - $totalPemakaianBerjalan;

        // 4. Hitung Stok Gudang
        $stokGudang = $barang->stok_akhir;

        return view('admin.permintaan.verifikasi', compact(
            'permintaan', 'jatahTahunan', 'totalPemakaianBerjalan', 'sisaJatahTahunan', 'stokGudang'
        ));
    }

    /**
     * Proses keputusan persetujuan barang oleh Admin (Subbagian Keuangan)
     */
    public function verify(Request $request, $id)
    {
        $request->validate([
            'status' => 'required|in:Disetujui,Ditolak',
            'jumlah_disetujui' => 'required|integer|min:0',
            'keterangan_evaluasi' => 'required|string|max:500'
        ]);

        $permintaan = PermintaanBarang::findOrFail($id);
        $barang = $permintaan->barang;
        $tahun = date('Y', strtotime($permintaan->tanggal));
        $bulan = date('m', strtotime($permintaan->tanggal));

        if ($request->status === 'Ditolak') {
            $permintaan->update([
                'status' => 'Ditolak',
                'jumlah_disetujui' => 0,
                'keterangan_evaluasi' => $request->keterangan_evaluasi,
                'tanggal_verifikasi' => now(),
                'verified_by' => Auth::id()
            ]);
            return redirect()->route('permintaan.index')->with('success', 'Permintaan berhasil Ditolak.');
        }

        $jumlahDisetujui = $request->jumlah_disetujui;

        // Validasi Relasi Stok Gudang vs Jumlah Disetujui
        $stokGudang = $barang->stok_akhir;
        if ($jumlahDisetujui > $stokGudang) {
            $kekurangan = $jumlahDisetujui - $stokGudang;
            // Status Khusus: tetap disetujui, namun sistem menandai "Perlu Pengadaan" di log monitoring stok
            session()->flash('warning', "Jumlah disetujui ($jumlahDisetujui) melebihi Stok Gudang ($stokGudang). Sistem mendeteksi kekurangan sebesar $kekurangan Unit. Diperlukan pengadaan segera!");
        }

        DB::beginTransaction();
        try {
            // Update tabel permintaan_barang
            $permintaan->update([
                'status' => 'Disetujui',
                'jumlah_disetujui' => $jumlahDisetujui,
                'keterangan_evaluasi' => $request->keterangan_evaluasi,
                'tanggal_verifikasi' => now(),
                'verified_by' => Auth::id()
            ]);

            // Jika disetujui > 0, buat transaksi barang keluar & rekam di pemakaian bulanan
            if ($jumlahDisetujui > 0) {
                // 1. Catat di Jurnal Barang Keluar Gudang
                BarangKeluar::create([
                    'tanggal' => $permintaan->tanggal,
                    'no_dokumen' => $permintaan->no_nota_dinas,
                    'barang_id' => $permintaan->barang_id,
                    'jumlah' => $jumlahDisetujui,
                    'instalasi_id' => $permintaan->instalasi_id
                ]);

                // 2. Akumulasikan ke Pemakaian Bulanan (untuk sisa jatah tahun berjalan)
                $pemakaian = PemakaianBulanan::firstOrNew([
                    'bulan' => (int) $bulan,
                    'tahun' => (int) $tahun,
                    'instalasi_id' => $permintaan->instalasi_id,
                    'barang_id' => $permintaan->barang_id
                ]);
                $pemakaian->jumlah += $jumlahDisetujui;
                $pemakaian->save();
            }

            DB::commit();
            return redirect()->route('permintaan.index')->with('success', 'Permintaan barang berhasil diverifikasi dan disetujui!');
        } catch (\\Exception $e) {
            DB::rollBack();
            return back()->withErrors('Terjadi kesalahan transaksional database: ' . $e->getMessage());
        }
    }
}`,

    routes: `<?php

use Illuminate\\Support\\Facades\\Route;
use App\\Http\\Controllers\\AuthController;
use App\\Http\\Controllers\\BarangController;
use App\\Http\\Controllers\\RkklController;
use App\\Http\\Controllers\\PermintaanBarangController;
use App\\Http\\Controllers\\LaporanController;

/*
|--------------------------------------------------------------------------
| Application Routes
|--------------------------------------------------------------------------
*/

Route::get('/', function () {
    return redirect()->route('login');
});

Route::get('/login', [AuthController::class, 'showLoginForm'])->name('login');
Route::post('/login', [AuthController::class, 'login']);
Route::post('/logout', [AuthController::class, 'logout'])->name('logout');

// Group Route yang Memerlukan Login
Route::middleware(['auth'])->group(function () {
    
    // DASHBOARD (Akses Kompleks Admin & Petugas)
    Route::get('/dashboard', [AuthController::class, 'dashboard'])->name('dashboard');
    Route::get('/profile', [AuthController::class, 'profile'])->name('profile');
    Route::put('/profile', [AuthController::class, 'updateProfile'])->name('profile.update');

    // MODUL BARANG (Master Barang, Satuan, Kategori)
    Route::resource('barang', BarangController::class);
    Route::resource('satuan', SatuanController::class);
    Route::resource('kategori', KategoriController::class);
    Route::resource('instalasi', InstalasiController::class);

    // KARTU STOK TRANSAKSI
    Route::get('/stok/monitoring', [BarangController::class, 'monitoringStok'])->name('stok.monitoring');
    Route::get('/stok/kekurangan', [BarangController::class, 'monitoringKekurangan'])->name('stok.kekurangan');
    
    Route::get('/barang-masuk', [BarangController::class, 'indexMasuk'])->name('masuk.index');
    Route::post('/barang-masuk', [BarangController::class, 'storeMasuk'])->name('masuk.store');
    
    Route::get('/barang-keluar', [BarangController::class, 'indexKeluar'])->name('keluar.index');
    Route::post('/barang-keluar', [BarangController::class, 'storeKeluar'])->name('keluar.store');

    // PERMINTAAN BARANG (Akses Berbeda Berdasarkan Role)
    Route::get('/permintaan', [PermintaanBarangController::class, 'index'])->name('permintaan.index');
    Route::get('/permintaan/create', [PermintaanBarangController::class, 'create'])->name('permintaan.create');
    Route::post('/permintaan', [PermintaanBarangController::class, 'store'])->name('permintaan.store');

    // LAPORAN & EKSPOR (7 Jenis Laporan)
    Route::get('/laporan/stok', [LaporanController::class, 'stok'])->name('laporan.stok');
    Route::get('/laporan/masuk', [LaporanController::class, 'masuk'])->name('laporan.masuk');
    Route::get('/laporan/keluar', [LaporanController::class, 'keluar'])->name('laporan.keluar');
    Route::get('/laporan/pemakaian', [LaporanController::class, 'pemakaian'])->name('laporan.pemakaian');
    Route::get('/laporan/permintaan', [LaporanController::class, 'permintaan'])->name('laporan.permintaan');
    Route::get('/laporan/rkkl', [LaporanController::class, 'rkkl'])->name('laporan.rkkl');
    Route::get('/laporan/pengadaan', [LaporanController::class, 'pengadaan'])->name('laporan.pengadaan');

    // AKSES ADMIN ONLY (Middleware Authorization)
    Route::middleware(['role:ADMIN'])->group(function () {
        // Kelola User
        Route::resource('user-management', UserManagementController::class);
        
        // Verifikasi & Evaluasi Nota Dinas Permintaan
        Route::get('/permintaan/{id}/verifikasi', [PermintaanBarangController::class, 'showVerificationForm'])->name('permintaan.verifikasi');
        Route::post('/permintaan/{id}/verifikasi', [PermintaanBarangController::class, 'verify'])->name('permintaan.verify.process');
        
        // RKKL & Saldo Awal Gudang
        Route::resource('rkkl', RkklController::class);
        Route::resource('saldo-awal', SaldoAwalController::class);
        Route::resource('pemakaian-bulanan', PemakaianBulananController::class)->except(['create', 'store']);
        
        // Pengaturan Sistem
        Route::get('/pengaturan', [AuthController::class, 'showSettingForm'])->name('config.index');
        Route::post('/pengaturan', [AuthController::class, 'updateConfig'])->name('config.update');
    });
});`
  };

  return (
    <div className="bg-slate-900 text-slate-100 rounded-xl overflow-hidden shadow-2xl border border-slate-800" id="dev-blueprint-container">
      {/* Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-slate-900 to-indigo-950 p-6 border-b border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <span className="bg-blue-500/20 text-blue-400 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-500/30">
            KEMENTERIAN PERHUBUNGAN RI
          </span>
          <h2 className="text-xl font-bold mt-2 font-sans tracking-tight text-white">
            Pusat Blueprint Arsitektur Laravel
          </h2>
          <p className="text-slate-400 text-xs mt-1">
            Rancangan komprehensif, skema ERD, migrasi, model, s.d. controller untuk keperluan Skripsi & Proyek Magang.
          </p>
        </div>
        <div className="flex items-center gap-3 bg-slate-800/80 p-3 rounded-lg border border-slate-700">
          <FileCode className="h-5 w-5 text-teal-400 animate-pulse" />
          <div className="text-right">
            <span className="block text-[10px] text-slate-400 uppercase font-mono">Target Framework</span>
            <span className="block text-xs font-bold text-white font-mono">PHP 8.2+ / Laravel 12</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap border-b border-slate-800 bg-slate-950 px-2 pt-2 gap-1">
        {[
          { id: 'analisis', label: 'Analisis & ERD', icon: FileText },
          { id: 'schema', label: 'Skema DB & Migrasi', icon: Database },
          { id: 'models', label: 'Eloquent Models', icon: Code },
          { id: 'controllers', label: 'Verifikator Controller', icon: FileCode },
          { id: 'routes', label: 'Routes & Auth', icon: ShieldCheck },
          { id: 'roadmap', label: 'Roadmap & Est', icon: Map },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-3 text-xs font-medium border-t-2 transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'border-blue-500 bg-slate-900 text-white rounded-t-md'
                  : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50'
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Content Area */}
      <div className="p-6 min-h-[450px]">
        
        {/* Tab 1: Analisis & ERD */}
        {activeTab === 'analisis' && (
          <div className="space-y-6 text-slate-300 text-sm">
            <div>
              <h3 className="text-base font-semibold text-white flex items-center gap-2 mb-3">
                <Lightbulb className="h-4 w-4 text-amber-400" />
                1. Analisis Kebutuhan Sistem & Pemangku Kepentingan
              </h3>
              <p className="leading-relaxed mb-3">
                Sistem Informasi Persediaan Barang Gudang (SIPEG) pada <strong>Distrik Navigasi Tipe A Kelas I Palembang</strong> dirancang untuk mengendalikan distribusi suku cadang mercusuar, peralatan SBNP, radio telkompel, dan logistik perkapalan. Tujuan utamanya adalah menegakkan kepatuhan pemakaian barang berdasarkan plafon anggaran kerja tahunan yang disebut <strong>RKKL (Rencana Kerja dan Anggaran Kementerian Negara/Lembaga)</strong>.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                <div className="bg-slate-800 p-4 rounded-lg border border-slate-700/60">
                  <span className="text-white font-semibold block text-xs mb-1 uppercase tracking-wider text-blue-400">Aktor 1: Admin (Kasubbag Keuangan)</span>
                  <ul className="list-disc pl-5 space-y-1 text-xs">
                    <li>Mengelola struktur master (barang, kategori, satuan, instalasi).</li>
                    <li>Menginput RKKL pagu tahunan untuk seluruh instalasi dilingkungan navigasi.</li>
                    <li>Mengevaluasi, menyetujui, mendukung, atau menolak Nota Dinas permintaan barang.</li>
                    <li>Memantau stok kritis, sisa saldo anggaran, dan ekspor laporan terperinci.</li>
                  </ul>
                </div>
                <div className="bg-slate-800 p-4 rounded-lg border border-slate-700/60">
                  <span className="text-white font-semibold block text-xs mb-1 uppercase tracking-wider text-teal-400">Aktor 2: Petugas Gudang (Operator Logistik)</span>
                  <ul className="list-disc pl-5 space-y-1 text-xs">
                    <li>Melakukan verifikasi fisik barang masuk (supplier) dan merekam kuantitasnya.</li>
                    <li>Mengeluarkan barang keluar berdasarkan Nota Dinas yang telah disetujui Admin.</li>
                    <li>Mencatat pengajuan permintaan barang instalasi via sistem secara realtime.</li>
                    <li>Memantau sisa stok fisik gudang dan mengurus pelaporan mutasi barang.</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-850 pt-5">
              <h3 className="text-base font-semibold text-white flex items-center gap-2 mb-3">
                <Info className="h-4 w-4 text-blue-400" />
                2. Use Case & Activity Diagram (Tekstual)
              </h3>
              <div className="bg-slate-950 p-4 rounded-lg border border-slate-850 font-mono text-xs space-y-4">
                <div>
                  <span className="text-blue-400 block font-bold">// USE CASE DIAGRAM REKAPITULASI</span>
                  - SYSTEM boundary: SIPEG Navigasi Palembang
                  <br />- ACTOR [Admin] --&gt; (Manage Users), (Manage Barang), (Manage RKKL), (Approve/Reject Request), (Export PDF/Excel), (View Dashboard Logs)
                  <br />- ACTOR [Petugas Gudang] --&gt; (Input Barang Masuk), (Input Barang Keluar), (Input Permintaan), (View Stok Monitoring)
                  <br />- (Approve/Reject Request) --&gt; Includes (Verify RKKL Budget) & (Evaluate Stock Quantity)
                </div>
                <div>
                  <span className="text-teal-400 block font-bold">// ACTIVITY FLOW: EVALUASI NOTA DINAS</span>
                  1. Petugas menginput pengajuan Permintaan Barang (Nota Dinas, Instalasi, Barang, Qty Diminta).
                  <br />2. System mencatat status &quot;Menunggu&quot;.
                  <br />3. Admin membuka halaman detail Verifikasi Permintaan.
                  <br />4. System otomatis mengambil data:
                  <br />&nbsp;&nbsp;&nbsp;&nbsp;- Jatah RKKL Tahunan SBNP untuk Barang X
                  <br />&nbsp;&nbsp;&nbsp;&nbsp;- Total Pemakaian Berjalan SBNP untuk Barang X
                  <br />&nbsp;&nbsp;&nbsp;&nbsp;- Sisa Jatah Pagu (= RKKL - Pemakaian)
                  <br />&nbsp;&nbsp;&nbsp;&nbsp;- Stok Fisik Gudang Sekarang
                  <br />5. Admin menginput Jumlah Disetujui berdasarkan sisa jatah.
                  <br />6. JIKA Jumlah Disetujui &gt; Stok Fisik Gudang --&gt; System menampulkan peringatan &quot;Kekurangan Stok (Perlu Pengadaan)&quot;.
                  <br />7. Admin menekan tombol &quot;Simpan Verifikasi&quot;.
                  <br />8. JIKA Status Disetujui --&gt; System otomatis mengurangi Stok Akhir, membuat trans barang keluar, & mengupdate Pemakaian Bulanan.
                </div>
              </div>
            </div>

            <div className="border-t border-slate-850 pt-5">
              <h3 className="text-base font-semibold text-white flex items-center gap-2 mb-3">
                <Database className="h-4 w-4 text-emerald-400" />
                3. ERD (Entity Relationship Diagram) - Hubungan Logis MySQL
              </h3>
              <p className="text-xs mb-3 text-slate-400">
                Hubungan relasional antar tabel penjelas normalisasi 3NF untuk integritas referensial database gudang:
              </p>
              <div className="overflow-x-auto text-xs">
                <table className="w-full text-left border-collapse border border-slate-800">
                  <thead>
                    <tr className="bg-slate-950 text-slate-300">
                      <th className="p-2 border border-slate-800">Nama Tabel</th>
                      <th className="p-2 border border-slate-800">Primary Key</th>
                      <th className="p-2 border border-slate-800">Foreign Keys & Relasi</th>
                      <th className="p-2 border border-slate-800">Tujuan Bisnis</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="hover:bg-slate-850">
                      <td className="p-2 border border-slate-800 font-bold font-mono">kategori_barang</td>
                      <td className="p-2 border border-slate-805">id</td>
                      <td className="p-2 border border-slate-800">-</td>
                      <td className="p-2 border border-slate-800">Klasifikasi inventaris navigasi (SBNP, Armada, Telkompel, dll)</td>
                    </tr>
                    <tr className="hover:bg-slate-850">
                      <td className="p-2 border border-slate-800 font-bold font-mono">barang</td>
                      <td className="p-2 border border-slate-805">id</td>
                      <td className="p-2 border border-slate-800">kategori_id (1:N), satuan_id (1:N)</td>
                      <td className="p-2 border border-slate-800">Master inventaris barang di dalam gudang</td>
                    </tr>
                    <tr className="hover:bg-slate-850">
                      <td className="p-2 border border-slate-800 font-bold font-mono">rkkl_tahunan</td>
                      <td className="p-2 border border-slate-806">id</td>
                      <td className="p-2 border border-slate-800">instalasi_id (1:N), barang_id (1:N)</td>
                      <td className="p-2 border border-slate-800">Plafon anggaran kuota pemakaian per kantor instalas per tahun</td>
                    </tr>
                    <tr className="hover:bg-slate-850">
                      <td className="p-2 border border-slate-800 font-bold font-mono">permintaan_barang</td>
                      <td className="p-2 border border-slate-808">id</td>
                      <td className="p-2 border border-slate-800">instalasi_id (1:N), barang_id (1:N), verified_by (1:N)</td>
                      <td className="p-2 border border-slate-800">Pencatatan pengajuan Nota Dinas permohonan barang</td>
                    </tr>
                    <tr className="hover:bg-slate-850">
                      <td className="p-2 border border-slate-800 font-bold font-mono">barang_masuk</td>
                      <td className="p-2 border border-slate-808">id</td>
                      <td className="p-2 border border-slate-800">barang_id (1:N)</td>
                      <td className="p-2 border border-slate-800">Pencatatan suplai masuk menambah saldo fisik stock</td>
                    </tr>
                    <tr className="hover:bg-slate-850">
                      <td className="p-2 border border-slate-800 font-bold font-mono">barang_keluar</td>
                      <td className="p-2 border border-slate-808">id</td>
                      <td className="p-2 border border-slate-800">barang_id (1:N), instalasi_id (1:N)</td>
                      <td className="p-2 border border-slate-800">Log pengeluaran barang fisik pasca verifikasi disetujui</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Skema DB & Migrasi */}
        {activeTab === 'schema' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center bg-slate-950 p-2 px-4 rounded-lg border border-slate-800">
              <span className="text-xs text-slate-400 font-mono">database/migrations/*.php</span>
              <button 
                onClick={() => handleCopy(codeSnippets.migrations, 'mig')}
                className="flex items-center gap-1.5 py-1 px-3 text-xs bg-slate-800 hover:bg-slate-705 text-white rounded border border-slate-700 cursor-pointer"
              >
                {copiedSection === 'mig' ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                {copiedSection === 'mig' ? 'Copied' : 'Copy Codes'}
              </button>
            </div>
            <pre className="p-4 bg-slate-950 text-emerald-400 font-mono text-xs rounded-lg overflow-x-auto max-h-[400px] border border-slate-850 select-text leading-relaxed">
              {codeSnippets.migrations}
            </pre>
          </div>
        )}

        {/* Tab 3: Eloquent Models */}
        {activeTab === 'models' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center bg-slate-950 p-2 px-4 rounded-lg border border-slate-800">
              <span className="text-xs text-slate-400 font-mono">app/Models/*.php</span>
              <button 
                onClick={() => handleCopy(codeSnippets.models, 'mod')}
                className="flex items-center gap-1.5 py-1 px-3 text-xs bg-slate-800 hover:bg-slate-705 text-white rounded border border-slate-700 cursor-pointer"
              >
                {copiedSection === 'mod' ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                {copiedSection === 'mod' ? 'Copied' : 'Copy Codes'}
              </button>
            </div>
            <pre className="p-4 bg-slate-950 text-sky-400 font-mono text-xs rounded-lg overflow-x-auto max-h-[400px] border border-slate-850 select-text leading-relaxed">
              {codeSnippets.models}
            </pre>
          </div>
        )}

        {/* Tab 4: Verifikator Controller */}
        {activeTab === 'controllers' && (
          <div className="space-y-4">
            <div className="bg-slate-800/40 p-4 rounded-lg border border-slate-700/60 flex items-start gap-3">
              <Info className="h-5 w-5 text-blue-400 shrink-0 mt-0.5" />
              <p className="text-xs text-slate-300 leading-relaxed">
                Di bawah ini adalah kode <strong>PermintaanBarangController.php</strong>. Di sinilah letak logika pencocokan sisa jatah tahunan (RKKL dikurangi pemakaian berjalan) serta pengecekan ketersediaan stok fisik gudang secara simultan untuk mendeteksi status <strong>&quot;Perlu Pengadaan&quot;</strong>.
              </p>
            </div>
            <div className="flex justify-between items-center bg-slate-950 p-2 px-4 rounded-lg border border-slate-800">
              <span className="text-xs text-slate-400 font-mono">app/Http/Controllers/PermintaanBarangController.php</span>
              <button 
                onClick={() => handleCopy(codeSnippets.controllers, 'ctrl')}
                className="flex items-center gap-1.5 py-1 px-3 text-xs bg-slate-800 hover:bg-slate-750 text-white rounded border border-slate-700 cursor-pointer"
              >
                {copiedSection === 'ctrl' ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                {copiedSection === 'ctrl' ? 'Copied' : 'Copy Codes'}
              </button>
            </div>
            <pre className="p-4 bg-slate-950 text-slate-200 font-mono text-xs rounded-lg overflow-x-auto max-h-[400px] border border-slate-850 select-text leading-relaxed">
              {codeSnippets.controllers}
            </pre>
          </div>
        )}

        {/* Tab 5: Routes & Auth */}
        {activeTab === 'routes' && (
          <div className="space-y-6">
            <div>
              <div className="flex justify-between items-center bg-slate-950 p-2 px-4 rounded-lg border border-slate-800 mb-3">
                <span className="text-xs text-slate-400 font-mono">routes/web.php</span>
                <button 
                  onClick={() => handleCopy(codeSnippets.routes, 'rt')}
                  className="flex items-center gap-1.5 py-1 px-3 text-xs bg-slate-800 hover:bg-slate-750 text-white rounded border border-slate-700 cursor-pointer"
                >
                  {copiedSection === 'rt' ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                  {copiedSection === 'rt' ? 'Copied' : 'Copy Codes'}
                </button>
              </div>
              <pre className="p-4 bg-slate-950 text-teal-400 font-mono text-xs rounded-lg overflow-x-auto max-h-[250px] border border-slate-850 select-text leading-relaxed">
                {codeSnippets.routes}
              </pre>
            </div>

            <div className="border-t border-slate-850 pt-5 space-y-3">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Keamanan & Otorisasi Sistem (Role Middleware)</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Middleware Laravel digunakan untuk memeriksa peran user secara ketat sebelum mengizinkan rute dijalankan. Jika ada pengguna dengan hak &lsquo;PETUGAS_GUDANG&rsquo; yang mencoba mengakses rute otorisasi verifikasi / rkkl, sistem akan menggagalkan akses dengan HTTP 403 Forbidden.
              </p>
              <div className="bg-slate-950 p-3 rounded border border-slate-850 font-mono text-xs text-amber-500">
                {`// app/Http/Middleware/RoleCheckMiddleware.php
public function handle(Request $request, Closure $next, ...$roles)
{
    if (!Auth::check()) {
        return redirect()->route('login');
    }

    $user = Auth::user();
    if (in_array($user->role, $roles)) {
        return $next($request);
    }

    abort(403, 'Akes Dilarang! Anda tidak memiliki kewibawaan mengakses fitur ini.');
}`}
              </div>
            </div>
          </div>
        )}

        {/* Tab 6: Roadmap & Estimasi */}
        {activeTab === 'roadmap' && (
          <div className="space-y-6 text-xs text-slate-300">
            <div>
              <h3 className="text-sm font-semibold text-white mb-2">Roadmap Pengembangan Sistem Informasi Persediaan</h3>
              <div className="relative border-l-2 border-blue-500 pl-4 ml-2 space-y-4">
                <div className="relative">
                  <span className="absolute -left-[21px] rounded-full bg-blue-500 h-2.5 w-2.5 border-4 border-slate-900 mt-1"></span>
                  <strong className="text-white block">Tahap 1: Analisis &amp; Desain Database (Minggu 1)</strong>
                  <p className="text-slate-400">Analisis kebutuhan lapangan, perancangan skema ERD, struktur tabel normalisasi, penyusunan kriteria pengujian fungsional.</p>
                </div>
                <div className="relative">
                  <span className="absolute -left-[21px] rounded-full bg-blue-500 h-2.5 w-2.5 border-4 border-slate-900 mt-1"></span>
                  <strong className="text-white block">Tahap 2: Setup Back-end &amp; Migrasi (Minggu 2)</strong>
                  <p className="text-slate-400">Penyusunan kode migrations Laravel, pembuatan Model Eloquent rujukan, pembuatan Seeder untuk master pelampung kapal, dan integrasi Laravel Auth.</p>
                </div>
                <div className="relative">
                  <span className="absolute -left-[21px] rounded-full bg-blue-500 h-2.5 w-2.5 border-4 border-slate-900 mt-1"></span>
                  <strong className="text-white block">Tahap 3: Implementasi Master &amp; RKKL (Minggu 3-4)</strong>
                  <p className="text-slate-400">Pembuatan formulir Master Inventaris, Kategori, Satuan, data stasiun instalasi penerima, kuota pagu jatah RKKL bulanan.</p>
                </div>
                <div className="relative">
                  <span className="absolute -left-[21px] rounded-full bg-blue-500 h-2.5 w-2.5 border-4 border-slate-900 mt-1"></span>
                  <strong className="text-white block">Tahap 4: Enjin Verifikasi &amp; Kartu Stok (Minggu 5-6)</strong>
                  <p className="text-slate-400">Membangun modul pengajuan Nota Dinas, panel evaluasi penentu kelayakan kuota RKKL vs stok, pencatatan masuk-keluar gudang otomatis berkurang.</p>
                </div>
                <div className="relative">
                  <span className="absolute -left-[21px] rounded-full bg-blue-500 h-2.5 w-2.5 border-4 border-slate-900 mt-1"></span>
                  <strong className="text-white block">Tahap 5: Pelaporan, Dashboard &amp; Testing (Minggu 7-8)</strong>
                  <p className="text-slate-400">Membangun generator laporan PDF/Excel, chart pemakaian, stress-testing integrasi database, penulisan manuskrip Laporan Magang/Skripsi.</p>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-800 pt-5">
              <h3 className="text-sm font-semibold text-white mb-2">Estimasi Pengerjaan &amp; Tenaga Kerja</h3>
              <p className="mb-2">Aplikasi skala instansi navigasi kementerian ini diperkirakan memakan waktu pengerjaan <strong>2 Bulan</strong> penuh (8 Minggu) oleh tim beranggotakan:</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div className="bg-slate-950 p-2.5 rounded border border-slate-800">
                  <span className="text-white font-mono font-bold block">1 System Analyst &amp; DB Designer</span>
                  <span className="text-[10px] text-slate-400 select-none">Durasi: 2 Minggu khusus fase awal.</span>
                </div>
                <div className="bg-slate-950 p-2.5 rounded border border-slate-800">
                  <span className="text-white font-mono font-bold block">1 Laravel Developer</span>
                  <span className="text-[10px] text-slate-400 select-none">Durasi: 6 Minggu untuk Back-end &amp; API.</span>
                </div>
                <div className="bg-slate-950 p-2.5 rounded border border-slate-800">
                  <span className="text-white font-mono font-bold block">1 Front-End UI/UX (AdminLTE)</span>
                  <span className="text-[10px] text-slate-400 select-none">Durasi: 5 Minggu untuk slicer tampilan templating.</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
