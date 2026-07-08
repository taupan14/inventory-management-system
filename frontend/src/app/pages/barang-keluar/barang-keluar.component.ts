// src/app/pages/barang-keluar/barang-keluar.component.ts
import { Component, inject, signal, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LucidePlus, LucideTrash2 } from '@lucide/angular';
import { BarangKeluarService } from '../../services/barang-keluar.service';
import { BarangService } from '../../services/barang.service';
import { AuthService } from '../../services/auth.service';
import { BarangKeluar } from '../../models/transaksi.model';
import { Barang } from '../../models/barang.model';
import { ModalComponent } from '../../components/shared/modal/modal.component';
import { PaginationComponent } from '../../components/shared/pagination/pagination.component';
import { ConfirmDialogComponent } from '../../components/shared/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-barang-keluar',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    LucidePlus,
    LucideTrash2,
    ModalComponent,
    PaginationComponent,
    ConfirmDialogComponent,
  ],
  template: `
    <div class="space-y-4">
      <div class="flex items-center justify-between">
        <h1 class="text-xl font-bold text-slate-800 dark:text-white">Barang Keluar</h1>
        <button
          (click)="openModal()"
          class="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-card text-sm font-medium hover:bg-primary/90 transition"
        >
          <svg lucidePlus [size]="16"></svg>
          Catat Barang Keluar
        </button>
      </div>

      <div class="bg-white dark:bg-slate-900 rounded-card shadow-sm p-4">
        @if (isLoading()) {
          <p class="text-sm text-slate-400 py-6 text-center">Memuat data...</p>
        } @else if (transaksiList().length === 0) {
          <p class="text-sm text-slate-400 py-6 text-center">Belum ada transaksi barang keluar.</p>
        } @else {
          <table class="w-full text-sm">
            <thead>
              <tr
                class="text-left text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800"
              >
                <th class="py-2">Tanggal</th>
                <th class="py-2">Barang</th>
                <th class="py-2">Jumlah</th>
                <th class="py-2">Keterangan</th>
                <th class="py-2">Dicatat Oleh</th>
                <th class="py-2 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              @for (t of transaksiList(); track t.id) {
                <tr class="border-b border-slate-100 dark:border-slate-800">
                  <td class="py-3 text-slate-700 dark:text-slate-200">{{ t.tanggal }}</td>
                  <td class="py-3 text-slate-700 dark:text-slate-200">
                    {{ t.namaBarang }} <span class="text-slate-400">({{ t.kodeBarang }})</span>
                  </td>
                  <td class="py-3 text-danger font-medium">-{{ t.jumlah }}</td>
                  <td class="py-3 text-slate-500 dark:text-slate-400">{{ t.keterangan || '-' }}</td>
                  <td class="py-3 text-slate-500 dark:text-slate-400">{{ t.namaUser }}</td>
                  <td class="py-3 text-right">
                    @if (canDelete(t)) {
                      <button
                        (click)="askDelete(t)"
                        class="text-danger p-1.5 hover:bg-danger/10 rounded-card"
                      >
                        <svg lucideTrash2 [size]="16"></svg>
                      </button>
                    }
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

    <app-modal [visible]="showModal()" title="Catat Barang Keluar" (close)="closeModal()">
      <form [formGroup]="form" (ngSubmit)="onSubmit()" class="space-y-4">
        <div>
          <label class="text-sm font-medium text-slate-600 dark:text-slate-300">Barang</label>
          <select
            formControlName="barangId"
            (change)="onBarangChange()"
            class="w-full mt-1 px-3 py-2 rounded-card border border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option [ngValue]="null" disabled>Pilih barang</option>
            @for (b of barangOptions(); track b.id) {
              <option [ngValue]="b.id">
                {{ b.namaBarang }} ({{ b.kodeBarang }}) — stok: {{ b.stok }}
              </option>
            }
          </select>
          @if (stokTersedia() !== null) {
            <p class="text-xs text-slate-400 mt-1">Stok tersedia saat ini: {{ stokTersedia() }}</p>
          }
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="text-sm font-medium text-slate-600 dark:text-slate-300">Jumlah</label>
            <input
              type="number"
              formControlName="jumlah"
              min="1"
              class="w-full mt-1 px-3 py-2 rounded-card border border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div>
            <label class="text-sm font-medium text-slate-600 dark:text-slate-300">Tanggal</label>
            <input
              type="date"
              formControlName="tanggal"
              class="w-full mt-1 px-3 py-2 rounded-card border border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        <div>
          <label class="text-sm font-medium text-slate-600 dark:text-slate-300"
            >Keterangan (opsional)</label
          >
          <textarea
            formControlName="keterangan"
            rows="2"
            class="w-full mt-1 px-3 py-2 rounded-card border border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
          ></textarea>
        </div>

        @if (errorMessage()) {
          <p class="text-sm text-danger">{{ errorMessage() }}</p>
        }

        <button
          type="submit"
          [disabled]="form.invalid || isSaving()"
          class="w-full bg-primary text-white py-2.5 rounded-card font-medium hover:bg-primary/90 disabled:opacity-50"
        >
          {{ isSaving() ? 'Menyimpan...' : 'Simpan' }}
        </button>
      </form>
    </app-modal>

    <app-confirm-dialog
      [visible]="!!transaksiToDelete()"
      title="Hapus Transaksi"
      message="Menghapus transaksi ini akan mengembalikan stok barang. Yakin?"
      (confirm)="confirmDelete()"
      (cancel)="transaksiToDelete.set(null)"
    />
  `,
})
export class BarangKeluarComponent implements OnInit {
  private fb = inject(FormBuilder);
  private barangKeluarService = inject(BarangKeluarService);
  private barangService = inject(BarangService);
  private authService = inject(AuthService);

  transaksiList = signal<BarangKeluar[]>([]);
  barangOptions = signal<Barang[]>([]);
  currentPage = signal(0);
  totalPages = signal(0);
  isLoading = signal(true);
  isSaving = signal(false);
  showModal = signal(false);
  errorMessage = signal<string | null>(null);
  transaksiToDelete = signal<BarangKeluar | null>(null);
  stokTersedia = signal<number | null>(null);

  form = this.fb.group({
    barangId: [null as number | null, Validators.required],
    jumlah: [1, [Validators.required, Validators.min(1)]],
    tanggal: [this.today(), Validators.required],
    keterangan: [''],
  });

  ngOnInit(): void {
    this.fetchData();
  }

  fetchData(): void {
    this.isLoading.set(true);
    this.barangKeluarService.getAll(this.currentPage(), 10).subscribe({
      next: (res) => {
        this.transaksiList.set(res.data.content);
        this.totalPages.set(res.data.totalPages);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false),
    });
  }

  onPageChange(page: number): void {
    this.currentPage.set(page);
    this.fetchData();
  }

  openModal(): void {
    this.barangService.getAll(0, 100, 'namaBarang,asc').subscribe((res) => {
      this.barangOptions.set(res.data.content);
    });
    this.form.reset({ barangId: null, jumlah: 1, tanggal: this.today(), keterangan: '' });
    this.stokTersedia.set(null);
    this.errorMessage.set(null);
    this.showModal.set(true);
  }

  closeModal(): void {
    this.showModal.set(false);
  }

  onBarangChange(): void {
    const selectedId = this.form.get('barangId')?.value;
    const selected = this.barangOptions().find((b) => b.id === selectedId);
    this.stokTersedia.set(selected ? selected.stok : null);
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    this.isSaving.set(true);
    this.errorMessage.set(null);

    const payload = this.form.getRawValue() as {
      barangId: number;
      jumlah: number;
      tanggal: string;
      keterangan: string;
    };

    this.barangKeluarService.create(payload).subscribe({
      next: () => {
        this.isSaving.set(false);
        this.showModal.set(false);
        this.currentPage.set(0);
        this.fetchData();
      },
      error: (err) => {
        this.isSaving.set(false);
        // Status 422 (InsufficientStockException) memberi pesan spesifik dari backend --
        // ditampilkan apa adanya karena sudah dirancang jelas sejak Tahap 11 ("tersedia: X, diminta: Y")
        this.errorMessage.set(err.error?.message ?? 'Gagal menyimpan transaksi.');
      },
    });
  }

  canDelete(t: BarangKeluar): boolean {
    return this.authService.currentRole() === 'ADMIN' || t.userId === this.authService.getUserId();
  }

  askDelete(t: BarangKeluar): void {
    this.transaksiToDelete.set(t);
  }

  confirmDelete(): void {
    const target = this.transaksiToDelete();
    if (!target) return;

    this.barangKeluarService.delete(target.id).subscribe({
      next: () => {
        this.transaksiToDelete.set(null);
        this.fetchData();
      },
      error: () => this.transaksiToDelete.set(null),
    });
  }

  private today(): string {
    return new Date().toISOString().split('T')[0];
  }
}
