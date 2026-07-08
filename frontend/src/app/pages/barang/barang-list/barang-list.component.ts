// src/app/pages/barang/barang-list/barang-list.component.ts
import { Component, inject, signal, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucidePlus, LucidePencil, LucideTrash2, LucideAlertTriangle } from '@lucide/angular';
import { BarangService } from '../../../services/barang.service';
import { Barang } from '../../../models/barang.model';
import { PaginationComponent } from '../../../components/shared/pagination/pagination.component';
import { SearchBarComponent } from '../../../components/shared/search-bar/search-bar.component';
import { ConfirmDialogComponent } from '../../../components/shared/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-barang-list',
  standalone: true,
  imports: [
    RouterLink,
    LucidePlus,
    LucidePencil,
    LucideTrash2,
    LucideAlertTriangle,
    PaginationComponent,
    SearchBarComponent,
    ConfirmDialogComponent,
  ],
  template: `
    <div class="space-y-4">
      <div class="flex items-center justify-between">
        <h1 class="text-xl font-bold text-slate-800 dark:text-white">Master Barang</h1>
        <a
          routerLink="/barang/tambah"
          class="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-card text-sm font-medium hover:bg-primary/90 transition"
        >
          <svg lucidePlus [size]="16"></svg>
          Tambah Barang
        </a>
      </div>

      <div class="bg-white dark:bg-slate-900 rounded-card shadow-sm p-4">
        <app-search-bar (search)="onSearch($event)" />

        @if (isLoading()) {
          <p class="text-sm text-slate-400 mt-6 text-center">Memuat data...</p>
        } @else if (barangList().length === 0) {
          <p class="text-sm text-slate-400 mt-6 text-center">Belum ada data barang.</p>
        } @else {
          <table class="w-full mt-4 text-sm">
            <thead>
              <tr
                class="text-left text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800"
              >
                <th class="py-2">Kode</th>
                <th class="py-2">Nama Barang</th>
                <th class="py-2">Kategori</th>
                <th class="py-2">Harga</th>
                <th class="py-2">Stok</th>
                <th class="py-2 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              @for (barang of barangList(); track barang.id) {
                <tr class="border-b border-slate-100 dark:border-slate-800">
                  <td class="py-3 text-slate-700 dark:text-slate-200">{{ barang.kodeBarang }}</td>
                  <td class="py-3 text-slate-700 dark:text-slate-200">{{ barang.namaBarang }}</td>
                  <td class="py-3 text-slate-700 dark:text-slate-200">{{ barang.kategori }}</td>
                  <td class="py-3 text-slate-700 dark:text-slate-200">
                    Rp {{ formatHarga(barang.harga) }}
                  </td>
                  <td class="py-3 text-slate-700 dark:text-slate-200">
                    <span class="flex items-center gap-1" [class.text-danger]="barang.stokMenipis">
                      {{ barang.stok }}
                      @if (barang.stokMenipis) {
                        <svg lucideAlertTriangle [size]="14"></svg>
                      }
                    </span>
                  </td>
                  <td class="py-3 text-right">
                    <div class="inline-flex items-center gap-1">
                      <a
                        [routerLink]="['/barang/edit', barang.id]"
                        class="inline-flex h-8 w-8 items-center justify-center rounded-card text-primary hover:bg-primary/10 transition-colors"
                      >
                        <svg lucidePencil [size]="16"></svg>
                      </a>

                      <button
                        type="button"
                        (click)="askDelete(barang)"
                        class="inline-flex h-8 w-8 items-center justify-center rounded-card text-danger hover:bg-danger/10 transition-colors"
                      >
                        <svg lucideTrash2 [size]="16"></svg>
                      </button>
                    </div>
                  </td>
                </tr>
              }
            </tbody>
          </table>

          <app-pagination
            [currentPage]="currentPage()"
            [totalPages]="totalPages()"
            (pageChange)="onPageChange($event)"
          />
        }
      </div>
    </div>

    <app-confirm-dialog
      [visible]="!!barangToDelete()"
      title="Hapus Barang"
      [message]="'Yakin ingin menghapus ' + (barangToDelete()?.namaBarang ?? '') + '?'"
      (confirm)="confirmDelete()"
      (cancel)="barangToDelete.set(null)"
    />
  `,
})
export class BarangListComponent implements OnInit {
  private barangService = inject(BarangService);

  barangList = signal<Barang[]>([]);
  currentPage = signal(0);
  totalPages = signal(0);
  isLoading = signal(true);
  keyword = signal('');
  barangToDelete = signal<Barang | null>(null);

  ngOnInit(): void {
    this.fetchData();
  }

  fetchData(): void {
    this.isLoading.set(true);
    this.barangService.getAll(this.currentPage(), 10, 'namaBarang,asc', this.keyword()).subscribe({
      next: (res) => {
        this.barangList.set(res.data.content);
        this.totalPages.set(res.data.totalPages);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false),
    });
  }

  onSearch(keyword: string): void {
    this.keyword.set(keyword);
    this.currentPage.set(0);
    this.fetchData();
  }

  onPageChange(page: number): void {
    this.currentPage.set(page);
    this.fetchData();
  }

  askDelete(barang: Barang): void {
    this.barangToDelete.set(barang);
  }

  confirmDelete(): void {
    const target = this.barangToDelete();
    if (!target) return;

    this.barangService.delete(target.id).subscribe({
      next: () => {
        this.barangToDelete.set(null);
        this.fetchData();
      },
      error: () => this.barangToDelete.set(null),
    });
  }

  formatHarga(value: number): string {
    return new Intl.NumberFormat('id-ID').format(value);
  }
}
