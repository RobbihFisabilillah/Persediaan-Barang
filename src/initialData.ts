/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  User, 
  KategoriBarang, 
  SatuanBarang, 
  InstalasiKerja, 
  Barang, 
  RKKL, 
  SaldoAwal, 
  PemakaianBulanan, 
  PermintaanBarang, 
  BarangMasuk, 
  BarangKeluar,
  SystemConfig
} from './types';

export const INITIAL_CONFIG: SystemConfig = {
  namaInstansi: 'Kementerian Perhubungan Republik Indonesia',
  distrikNavigasi: 'Distrik Navigasi Tipe A Kelas I Palembang',
  tahunAnggaranAktif: 2026,
  thresholdHampirHabis: 15,
  kepalaKantor: 'Marta Hardisarwono, S.E., M.Si.',
  nipKepalaKantor: '197412151998031002'
};

export const INITIAL_USERS: User[] = [
  {
    id: 'usr-1',
    name: 'Budi Hartono, S.T.',
    email: 'budi.hartono@hubla.go.id',
    nip: '198205122008121004',
    jabatan: 'Kepala Subbagian Keuangan & Admin SIM',
    role: 'ADMIN',
    status: 'Aktif'
  },
  {
    id: 'usr-2',
    name: 'Rian Wijaya',
    email: 'rian.gudang@hubla.go.id',
    nip: '198810232014021003',
    jabatan: 'Petugas Pengelola Penyimpanan Barang Gudang',
    role: 'PETUGAS_GUDANG',
    status: 'Aktif'
  },
  {
    id: 'usr-3',
    name: 'Ahmad Faisal, A.Md.',
    email: 'ahmad.faisal@hubla.go.id',
    nip: '199104082015031001',
    jabatan: 'Admin Teknis Instalasi SBNP',
    instalasi: 'SBNP',
    role: 'PETUGAS_GUDANG',
    status: 'Aktif'
  }
];

export const INITIAL_KATEGORI: KategoriBarang[] = [
  { id: 'kat-1', nama: 'Suku Cadang SBNP (Sarana Bantu Navigasi Pelayaran)', kodePrefix: 'SBNP', deskripsi: 'Peralatan lentera, baterai, panel surya, radar reflector untuk menunjang keandalan suar pelindung pelayaran.' },
  { id: 'kat-2', nama: 'Suku Cadang Kelautan & Armada', kodePrefix: 'AMND', deskripsi: 'Suku cadang kapal negara navigasi (KN. Alnilam, KN. Andromeda, dll) seperti filter, cat kapal, tali tambat.' },
  { id: 'kat-3', nama: 'Alat Komunikasi & Telekomunikasi Pelayaran', kodePrefix: 'TLKP', deskripsi: 'Suku cadang radio komunikasi VHF/HF maritime, transponder AIS, GPS, radar penerima, stasiun bumi.' },
  { id: 'kat-4', nama: 'Bahan Bakar & Pelumas', kodePrefix: 'BBMP', deskripsi: 'Minyak solar HSD, pelumas dexron, grease navigasi tahan tawar-asin.' },
  { id: 'kat-5', nama: 'Peralatan Umum & K3 Gudang', kodePrefix: 'GGUM', deskripsi: 'Peralatan safety harness, helm kerja, sepatu booth, senter sorot, genset portabel.' }
];

export const INITIAL_SATUAN: SatuanBarang[] = [
  { id: 'sat-1', nama: 'Pieces', singkatan: 'PCS' },
  { id: 'sat-2', nama: 'Unit', singkatan: 'UNIT' },
  { id: 'sat-3', nama: 'Liter', singkatan: 'LTR' },
  { id: 'sat-4', nama: 'Roll', singkatan: 'ROLL' },
  { id: 'sat-5', nama: 'Kilogram', singkatan: 'KG' },
  { id: 'sat-6', nama: 'Meter', singkatan: 'MTR' }
];

export const INITIAL_INSTALASI: InstalasiKerja[] = [
  { id: 'inst-1', nama: 'SBNP (Sarana Bantu Navigasi Pelayaran)', kode: 'SBNP', kepalaInstalasi: 'Ir. Haryanto, M.T.', nipKepala: '197906152003121002' },
  { id: 'inst-2', nama: 'Armada & Kapal Negara Navigasi', kode: 'Armada', kepalaInstalasi: 'Capt. Bambang Sunarto', nipKepala: '198104202005021001' },
  { id: 'inst-3', nama: 'Pengamatan Laut', kode: 'Pengamatan Laut', kepalaInstalasi: 'Retno Wulandari, S.Si.', nipKepala: '198509122010122003' },
  { id: 'inst-4', nama: 'Telkompel (Telekomunikasi Pelayaran)', kode: 'Telkompel', kepalaInstalasi: 'Dedi Kurniawan, S.Kom.', nipKepala: '198308112009121003' },
  { id: 'inst-5', nama: 'VTS (Vessel Traffic Services)', kode: 'VTS', kepalaInstalasi: 'Sutrisno Adi, M.Eng.', nipKepala: '198007302006041002' }
];

export const INITIAL_BARANG: Barang[] = [
  {
    id: 'brg-1',
    kodeBarang: 'BRG-SBNP-001',
    namaBarang: 'Baterai SBNP Deep Cycle Valve Regulated 12V 100Ah',
    kategoriId: 'kat-1',
    satuanId: 'sat-2',
    keterangan: 'Baterai khusus penyimpan daya panel surya untuk rambu lampu suar.',
    statusAktif: 'Aktif'
  },
  {
    id: 'brg-2',
    kodeBarang: 'BRG-SBNP-002',
    namaBarang: 'Modul Panel Surya Monocrystalline 100Wp',
    kategoriId: 'kat-1',
    satuanId: 'sat-2',
    keterangan: 'Pengisi daya matahari untuk mercusuar suar laut.',
    statusAktif: 'Aktif'
  },
  {
    id: 'brg-3',
    kodeBarang: 'BRG-SBNP-003',
    namaBarang: 'Lampu Lentera LED Flasher SBNP Navigational (Warna Merah)',
    kategoriId: 'kat-1',
    satuanId: 'sat-2',
    keterangan: 'Lentera luar ruangan visibilitas tinggi jarak pancar 5 Nautical Mile.',
    statusAktif: 'Aktif'
  },
  {
    id: 'brg-4',
    kodeBarang: 'BRG-AMND-001',
    namaBarang: 'Filter Solar Racor Separator 500FG Kapal Navigasi',
    kategoriId: 'kat-2',
    satuanId: 'sat-1',
    keterangan: 'Penyaring bahan bakar mesin kapal negara navigasi KN. Andromeda.',
    statusAktif: 'Aktif'
  },
  {
    id: 'brg-5',
    kodeBarang: 'BRG-AMND-002',
    namaBarang: 'Tali Tambat Polypropylene (PP) Multistrand 2 Inci',
    kategoriId: 'kat-2',
    satuanId: 'sat-4',
    keterangan: 'Tali mooring tambat sandar kapal navigasi di dermaga Palembang.',
    statusAktif: 'Aktif'
  },
  {
    id: 'brg-6',
    kodeBarang: 'BRG-TLKP-001',
    namaBarang: 'Transceiver Radio Marine ICOM IC-M330 VHF',
    kategoriId: 'kat-3',
    satuanId: 'sat-2',
    keterangan: 'Perangkat komunikasi radio kapal-ke-pantai stasiun navigasi.',
    statusAktif: 'Aktif'
  },
  {
    id: 'brg-7',
    kodeBarang: 'BRG-BBMP-001',
    namaBarang: 'Oli Mesin Diesel Marine Pertamina Meditran SMX SAE 40',
    kategoriId: 'kat-4',
    satuanId: 'sat-3',
    keterangan: 'Pelumas mesin diesel induk kapal navigasi tipe berat.',
    statusAktif: 'Aktif'
  },
  {
    id: 'brg-8',
    kodeBarang: 'BRG-GGUM-001',
    namaBarang: 'Body Harness Safety Double Lanyard Karabiner',
    kategoriId: 'kat-5',
    satuanId: 'sat-2',
    keterangan: 'Alat keselamatan panjat menara suar mercusuar.',
    statusAktif: 'Aktif'
  },
  {
    id: 'brg-9',
    kodeBarang: 'BRG-SBNP-004',
    namaBarang: 'Rantai Pelampung Suar (Buoy Shackle & Chain) 24mm',
    kategoriId: 'kat-1',
    satuanId: 'sat-6',
    keterangan: 'Rantai penahan posisi pelampung rambu navigasi di perairan Sungai Musi.',
    statusAktif: 'Aktif'
  }
];

export const INITIAL_RKKL: RKKL[] = [
  // 2026 RKKL allocation
  // SBNP allocations
  { id: 'rk-1', tahunAnggaran: 2026, instalasiId: 'inst-1', barangId: 'brg-1', jumlahKebutuhan: 40 }, // Baterai (SBNP)
  { id: 'rk-2', tahunAnggaran: 2026, instalasiId: 'inst-1', barangId: 'brg-2', jumlahKebutuhan: 20 }, // Panel Surya (SBNP)
  { id: 'rk-3', tahunAnggaran: 2026, instalasiId: 'inst-1', barangId: 'brg-3', jumlahKebutuhan: 15 }, // Lentera (SBNP)
  { id: 'rk-4', tahunAnggaran: 2026, instalasiId: 'inst-1', barangId: 'brg-8', jumlahKebutuhan: 10 }, // Safety Harness (SBNP)
  { id: 'rk-5', tahunAnggaran: 2026, instalasiId: 'inst-1', barangId: 'brg-9', jumlahKebutuhan: 150 }, // Rantai (SBNP 150 meter)

  // Armada allocations
  { id: 'rk-6', tahunAnggaran: 2026, instalasiId: 'inst-2', barangId: 'brg-4', jumlahKebutuhan: 50 }, // Filter Racor (Armada)
  { id: 'rk-7', tahunAnggaran: 2026, instalasiId: 'inst-2', barangId: 'brg-5', jumlahKebutuhan: 10 }, // Tali Tambat (Armada)
  { id: 'rk-8', tahunAnggaran: 2026, instalasiId: 'inst-2', barangId: 'brg-7', jumlahKebutuhan: 2000 }, // Oli Meditran (Armada 2000 Liter)

  // Telkompel & VTS allocations
  { id: 'rk-9', tahunAnggaran: 2026, instalasiId: 'inst-4', barangId: 'brg-6', jumlahKebutuhan: 8 },  // Radio ICOM
  { id: 'rk-10', tahunAnggaran: 2026, instalasiId: 'inst-5', barangId: 'brg-6', jumlahKebutuhan: 5 }  // Radio VTS
];

export const INITIAL_SALDO_AWAL: SaldoAwal[] = [
  // Stock from 2025 ending balance
  { id: 'sa-1', tahun: 2026, barangId: 'brg-1', jumlah: 25 },  // Baterai
  { id: 'sa-2', tahun: 2026, barangId: 'brg-2', jumlah: 12 },  // Panel Surya
  { id: 'sa-3', tahun: 2026, barangId: 'brg-3', jumlah: 8 },   // Lentera
  { id: 'sa-4', tahun: 2026, barangId: 'brg-4', jumlah: 15 },  // Filter Racor
  { id: 'sa-5', tahun: 2026, barangId: 'brg-5', jumlah: 4 },   // Tali Tambat
  { id: 'sa-6', tahun: 2026, barangId: 'brg-6', jumlah: 3 },   // Radio ICOM
  { id: 'sa-7', tahun: 2026, barangId: 'brg-7', jumlah: 500 }, // Oli SMX
  { id: 'sa-8', tahun: 2026, barangId: 'brg-8', jumlah: 6 },   // Safety Harness
  { id: 'sa-9', tahun: 2026, barangId: 'brg-9', jumlah: 80 }   // Rantai Buoy (80m)
];

export const INITIAL_BARANG_MASUK: BarangMasuk[] = [
  // Incoming barang in fiscal 2026
  { id: 'bm-1', tanggal: '2026-02-10', noDokumen: 'DOK-MASUK-2026-001', barangId: 'brg-1', jumlah: 30, supplier: 'CV. Samudera Prima Power' },
  { id: 'bm-2', tanggal: '2026-02-15', noDokumen: 'DOK-MASUK-2026-002', barangId: 'brg-2', jumlah: 15, supplier: 'PT. Solar Energy Nusantara' },
  { id: 'bm-3', tanggal: '2026-03-05', noDokumen: 'DOK-MASUK-2026-003', barangId: 'brg-3', jumlah: 10, supplier: 'Pharos Marine Ltd.' },
  { id: 'bm-4', tanggal: '2026-03-20', noDokumen: 'DOK-MASUK-2026-004', barangId: 'brg-4', jumlah: 40, supplier: 'CV. Bahari Spareparts Palembang' },
  { id: 'bm-5', tanggal: '2026-04-12', noDokumen: 'DOK-MASUK-2026-005', barangId: 'brg-7', jumlah: 1500, supplier: 'PT. Pertamina Lubricants' },
  { id: 'bm-6', tanggal: '2026-05-02', noDokumen: 'DOK-MASUK-2026-006', barangId: 'brg-9', jumlah: 100, supplier: 'PT. Baja Samudra Nusantara' }
];

export const INITIAL_BARANG_KELUAR: BarangKeluar[] = [
  // Outgoing cargo under approved requests
  { id: 'bk-1', tanggal: '2026-03-01', noDokumen: 'ND-OUT-2026-101', barangId: 'brg-1', jumlah: 10, instalasiId: 'inst-1' }, // SBNP out
  { id: 'bk-2', tanggal: '2026-03-02', noDokumen: 'ND-OUT-2026-101', barangId: 'brg-2', jumlah: 5, instalasiId: 'inst-1' },
  { id: 'bk-3', tanggal: '2026-04-05', noDokumen: 'ND-OUT-2026-102', barangId: 'brg-4', jumlah: 12, instalasiId: 'inst-2' }, // Armada out
  { id: 'bk-4', tanggal: '2026-04-20', noDokumen: 'ND-OUT-2026-103', barangId: 'brg-7', jumlah: 400, instalasiId: 'inst-2' }, // Armada out
  { id: 'bk-5', tanggal: '2026-05-15', noDokumen: 'ND-OUT-2026-104', barangId: 'brg-9', jumlah: 30, instalasiId: 'inst-1' }  // SBNP out Rantai
];

export const INITIAL_PEMAKAIAN_BULANAN: PemakaianBulanan[] = [
  // Initial monthly usage logs accumulated
  // Month 3 (Maret) 2026
  { id: 'pm-1', bulan: 3, tahun: 2026, instalasiId: 'inst-1', barangId: 'brg-1', jumlah: 10 },
  { id: 'pm-2', bulan: 3, tahun: 2026, instalasiId: 'inst-1', barangId: 'brg-2', jumlah: 5 },
  // Month 4 (April) 2026
  { id: 'pm-3', bulan: 4, tahun: 2026, instalasiId: 'inst-2', barangId: 'brg-4', jumlah: 12 },
  { id: 'pm-4', bulan: 4, tahun: 2026, instalasiId: 'inst-2', barangId: 'brg-7', jumlah: 400 },
  // Month 5 (Mei) 2026
  { id: 'pm-5', bulan: 5, tahun: 2026, instalasiId: 'inst-1', barangId: 'brg-9', jumlah: 30 }
];

export const INITIAL_PERMINTAAN: PermintaanBarang[] = [
  {
    id: 'req-1',
    noNotaDinas: 'ND.61/SBNP/NV/VI-2026',
    tanggal: '2026-06-01',
    instalasiId: 'inst-1', // SBNP
    barangId: 'brg-1', // Baterai SBNP
    jumlahDiminta: 15,
    jumlahDisetujui: 15,
    status: 'Disetujui',
    keteranganEvaluasi: 'Sesuai dengan RKKL Tahun 2026 (Jatah 40, Terpakai Baru 10). Stok di gudang mencukupi.',
    tanggalVerifikasi: '2026-06-02'
  },
  {
    id: 'req-2',
    noNotaDinas: 'ND.120/ARMADA/NV/VI-2026',
    tanggal: '2026-06-03',
    instalasiId: 'inst-2', // Armada
    barangId: 'brg-4', // Filter solar
    jumlahDiminta: 10,
    jumlahDisetujui: 10,
    status: 'Disetujui',
    keteranganEvaluasi: 'Evaluasi RKKL mencukupi. Terpakai sebelumnya 12 dari jatah 50. Disetujui penuh.',
    tanggalVerifikasi: '2026-06-04'
  },
  {
    id: 'req-3',
    noNotaDinas: 'ND.66/SBNP/NV/VI-2026',
    tanggal: '2026-06-05',
    instalasiId: 'inst-1', // SBNP
    barangId: 'brg-3', // Lentera Merah
    jumlahDiminta: 8,
    jumlahDisetujui: 0,
    status: 'Menunggu',
    keteranganEvaluasi: 'Sedang dievaluasi oleh Subbagian Keuangan.'
  },
  {
    id: 'req-4',
    noNotaDinas: 'ND.45/VTS/NV/VI-2026',
    tanggal: '2026-06-06',
    instalasiId: 'inst-5', // VTS
    barangId: 'brg-6', // Radio
    jumlahDiminta: 6,
    // Note: RKKL VTS for layout Radio is 5.
    // They are asking for 6 which exceeds RKKL. Also current stock in warehouse is sa-6(3) + bm-0 = 3 units.
    // Admin will evaluate this.
    jumlahDisetujui: 0,
    status: 'Menunggu',
    keteranganEvaluasi: 'Menunggu evaluasi jatah RKKL tahunan (Budget VTS hanya 5 unit, diminta 6 unit).'
  },
  {
    id: 'req-5',
    noNotaDinas: 'ND.132/ARMADA/NV/VI-2026',
    tanggal: '2026-06-07',
    instalasiId: 'inst-2',
    barangId: 'brg-5', // Tali tambat (Saldo awal 4, masuk 0, keluar 0 = Stok 4)
    jumlahDiminta: 6, // Exceeds stock (4 available). Will cause shortage alert.
    jumlahDisetujui: 0,
    status: 'Menunggu',
    keteranganEvaluasi: 'Evaluasi sisa jatah mencukupi, namun stok gudang kritis (hanya bersisa 4 Roll).'
  },
  {
    id: 'req-6',
    noNotaDinas: 'ND.12/TLKP/NV/V-2026',
    tanggal: '2026-05-20',
    instalasiId: 'inst-4', // Telkompel
    barangId: 'brg-6', // Radio
    // Exceeded total RKKL for that item or unbudgeted
    jumlahDiminta: 10, // Telkompel only has 8 budgeted.
    jumlahDisetujui: 0,
    status: 'Ditolak',
    keteranganEvaluasi: 'Ditolak. Permintaan 10 unit melebihi jatah RKKL tahunan Telkompel yang dianggarkan sebesar 8 unit.',
    tanggalVerifikasi: '2026-05-25'
  }
];
