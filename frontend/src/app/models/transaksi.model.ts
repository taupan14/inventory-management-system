// src/app/models/transaksi.model.ts
export interface BarangMasuk {
  id: number;
  kodeBarang: string;
  namaBarang: string;
  jumlah: number;
  tanggal: string;
  keterangan: string;
  namaUser: string;
  userId: number;
}

export interface BarangMasukRequest {
  barangId: number;
  jumlah: number;
  tanggal: string;
  keterangan?: string;
}

export interface BarangKeluar {
  id: number;
  kodeBarang: string;
  namaBarang: string;
  jumlah: number;
  tanggal: string;
  keterangan: string;
  namaUser: string;
  userId: number;
}

export interface BarangKeluarRequest {
  barangId: number;
  jumlah: number;
  tanggal: string;
  keterangan?: string;
}
