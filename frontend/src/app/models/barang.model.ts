// src/app/models/barang.model.ts
export interface Barang {
  id: number;
  kodeBarang: string;
  namaBarang: string;
  kategori: string;
  satuan: string;
  harga: number;
  stok: number;
  stokMenipis: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface BarangRequest {
  kodeBarang: string;
  namaBarang: string;
  kategori: string;
  satuan: string;
  harga: number;
  stok?: number;
}

export interface PageResponse<T> {
  content: T[];
  currentPage: number;
  totalPages: number;
  totalElements: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
