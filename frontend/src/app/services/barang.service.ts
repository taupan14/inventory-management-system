// src/app/services/barang.service.ts
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse, Barang, BarangRequest, PageResponse } from '../models/barang.model';
import { environment } from '../../environments/environment';

const API_URL = `${environment.apiUrl}/barang`;

@Injectable({ providedIn: 'root' })
export class BarangService {
  private http = inject(HttpClient);

  getAll(
    page: number,
    size: number,
    sort: string,
    keyword?: string,
    kategori?: string,
  ): Observable<ApiResponse<PageResponse<Barang>>> {
    let params = new HttpParams().set('page', page).set('size', size).set('sort', sort);

    if (keyword) params = params.set('keyword', keyword);
    if (kategori) params = params.set('kategori', kategori);

    return this.http.get<ApiResponse<PageResponse<Barang>>>(API_URL, { params });
  }

  getKategori(): Observable<ApiResponse<string[]>> {
    return this.http.get<ApiResponse<string[]>>(`${API_URL}/kategori`);
  }

  getById(id: number): Observable<ApiResponse<Barang>> {
    return this.http.get<ApiResponse<Barang>>(`${API_URL}/${id}`);
  }

  create(request: BarangRequest): Observable<ApiResponse<Barang>> {
    return this.http.post<ApiResponse<Barang>>(API_URL, request);
  }

  update(id: number, request: BarangRequest): Observable<ApiResponse<Barang>> {
    return this.http.put<ApiResponse<Barang>>(`${API_URL}/${id}`, request);
  }

  delete(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${API_URL}/${id}`);
  }
}
