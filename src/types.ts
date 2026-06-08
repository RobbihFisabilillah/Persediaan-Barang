/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// User Roles
export type Role = 'ADMIN' | 'PETUGAS_GUDANG';

export interface User {
  id: string;
  name: string;
  email: string;
  nip: string;
  jabatan: string;
  instalasi?: string; // Optional for Petugas Gudang attached to an installation
  role: Role;
  status: 'Aktif' | 'Nonaktif';
}

export interface KategoriBarang {
  id: string;
  nama: string;
  kodePrefix: string;
  deskripsi: string;
}

export interface SatuanBarang {
  id: string;
  nama: string; // e.g., PCS, Unit, Liter, Roll, Pack
  singkatan: string;
}

export interface InstalasiKerja {
  id: string;
  nama: string; // SBNP, Armada, Pengamatan Laut, Telkompel, VTS
  kode: string;
  kepalaInstalasi: string;
  nipKepala: string;
}

export interface Barang {
  id: string;
  kodeBarang: string;
  namaBarang: string;
  kategoriId: string;
  satuanId: string;
  keterangan: string;
  statusAktif: 'Aktif' | 'Nonaktif';
}

export interface RKKL {
  id: string;
  tahunAnggaran: number;
  instalasiId: string; // or code
  barangId: string;
  jumlahKebutuhan: number;
}

export interface SaldoAwal {
  id: string;
  tahun: number;
  barangId: string;
  jumlah: number;
}

export interface PemakaianBulanan {
  id: string;
  bulan: number; // 1 - 12
  tahun: number;
  instalasiId: string;
  barangId: string;
  jumlah: number;
}

export interface PermintaanBarang {
  id: string;
  noNotaDinas: string;
  tanggal: string;
  instalasiId: string;
  barangId: string;
  jumlahDiminta: number;
  jumlahDisetujui: number;
  status: 'Menunggu' | 'Disetujui' | 'Ditolak';
  keteranganEvaluasi?: string;
  tanggalVerifikasi?: string;
}

export interface BarangMasuk {
  id: string;
  tanggal: string;
  noDokumen: string;
  barangId: string;
  jumlah: number;
  supplier?: string;
}

export interface BarangKeluar {
  id: string;
  tanggal: string;
  noDokumen: string; // Usually refers to approved Permintaan (e.g., Surat Jalan / SPB)
  barangId: string;
  jumlah: number;
  instalasiId: string;
}

// System settings
export interface SystemConfig {
  namaInstansi: string;
  distrikNavigasi: string;
  tahunAnggaranAktif: number;
  thresholdHampirHabis: number;
  kepalaKantor: string;
  nipKepalaKantor: string;
}
