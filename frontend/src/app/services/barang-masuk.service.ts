// src/app/services/barang-masuk.service.ts
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse, PageResponse } from '../models/barang.model';
import { BarangMasuk, BarangMasukRequest } from '../models/transaksi.model';
import { environment } from '../../environments/environment';

const API_URL = `${environment.apiUrl}/barang-masuk`;

@Injectable({ providedIn: 'root' })
export class BarangMasukService {
  private http = inject(HttpClient);

  getAll(page: number, size: number): Observable<ApiResponse<PageResponse<BarangMasuk>>> {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size)
      .set('sort', 'createdAt,desc');
    return this.http.get<ApiResponse<PageResponse<BarangMasuk>>>(API_URL, { params });
  }

  create(request: BarangMasukRequest): Observable<ApiResponse<BarangMasuk>> {
    return this.http.post<ApiResponse<BarangMasuk>>(API_URL, request);
  }

  delete(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${API_URL}/${id}`);
  }
}
