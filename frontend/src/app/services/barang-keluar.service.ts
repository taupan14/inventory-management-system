// src/app/services/barang-keluar.service.ts
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse, PageResponse } from '../models/barang.model';
import { BarangKeluar, BarangKeluarRequest } from '../models/transaksi.model';
import { environment } from '../../environments/environment';

const API_URL = `${environment.apiUrl}/barang-keluar`;

@Injectable({ providedIn: 'root' })
export class BarangKeluarService {
  private http = inject(HttpClient);

  getAll(page: number, size: number): Observable<ApiResponse<PageResponse<BarangKeluar>>> {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size)
      .set('sort', 'createdAt,desc');
    return this.http.get<ApiResponse<PageResponse<BarangKeluar>>>(API_URL, { params });
  }

  create(request: BarangKeluarRequest): Observable<ApiResponse<BarangKeluar>> {
    return this.http.post<ApiResponse<BarangKeluar>>(API_URL, request);
  }

  delete(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${API_URL}/${id}`);
  }
}
