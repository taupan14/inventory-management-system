// src/app/models/dashboard.model.ts
export interface BarangHampirHabis {
  namaBarang: string;
  stok: number;
}

export interface Aktivitas {
  tipe: 'MASUK' | 'KELUAR';
  namaBarang: string;
  jumlah: number;
  namaUser: string;
  waktu: string;
}

export interface DashboardData {
  totalBarang: number;
  totalStok: number;
  jumlahJenisBarang: number;
  totalBarangMasukBulanIni: number;
  totalBarangKeluarBulanIni: number;
  barangHampirHabis: BarangHampirHabis[];
  grafikBarangMasukBulanan: Record<number, number>;
  grafikBarangKeluarBulanan: Record<number, number>;
  aktivitasTerbaru: Aktivitas[];
}
