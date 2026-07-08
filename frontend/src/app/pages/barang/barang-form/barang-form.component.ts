// src/app/pages/barang/barang-form/barang-form.component.ts
import { Component, inject, signal, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { BarangService } from '../../../services/barang.service';

import { FieldErrorComponent } from '../../../components/shared/field-error/field-error.component';
import { noWhitespaceValidator } from '../../../utils/validators';

@Component({
  selector: 'app-barang-form',
  standalone: true,
  imports: [ReactiveFormsModule, FieldErrorComponent],
  template: `
    <div class="max-w-lg bg-white dark:bg-slate-900 rounded-card shadow-sm p-6">
      <h1 class="text-xl font-bold text-slate-800 dark:text-white mb-6">
        {{ isEditMode() ? 'Edit Barang' : 'Tambah Barang' }}
      </h1>

      <form [formGroup]="form" (ngSubmit)="onSubmit()" class="space-y-4">
        <div>
          <label class="text-sm font-medium text-slate-600 dark:text-slate-300">Kode Barang</label>
          <input
            type="text"
            formControlName="kodeBarang"
            class="w-full mt-1 px-3 py-2 rounded-card border border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <app-field-error [control]="form.get('kodeBarang')" />
        </div>

        <div>
          <label class="text-sm font-medium text-slate-600 dark:text-slate-300">Nama Barang</label>
          <input
            type="text"
            formControlName="namaBarang"
            class="w-full mt-1 px-3 py-2 rounded-card border border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <app-field-error [control]="form.get('namaBarang')" />
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="text-sm font-medium text-slate-600 dark:text-slate-300">Kategori</label>
            <input
              type="text"
              formControlName="kategori"
              class="w-full mt-1 px-3 py-2 rounded-card border border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <app-field-error [control]="form.get('kategori')" />
          </div>
          <div>
            <label class="text-sm font-medium text-slate-600 dark:text-slate-300">Satuan</label>
            <input
              type="text"
              formControlName="satuan"
              placeholder="pcs, box, kg"
              class="w-full mt-1 px-3 py-2 rounded-card border border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <app-field-error [control]="form.get('satuan')" />
          </div>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="text-sm font-medium text-slate-600 dark:text-slate-300">Harga</label>
            <input
              type="number"
              formControlName="harga"
              class="w-full mt-1 px-3 py-2 rounded-card border border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <app-field-error [control]="form.get('harga')" />
          </div>
          <div>
            <label class="text-sm font-medium text-slate-600 dark:text-slate-300">
              Stok Awal
              @if (isEditMode()) {
                <span class="text-xs text-slate-400">(tidak bisa diubah di sini)</span>
              }
            </label>
            <input
              type="number"
              formControlName="stok"
              [readonly]="isEditMode()"
              class="w-full mt-1 px-3 py-2 rounded-card border border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary read-only:opacity-60"
            />
            <app-field-error [control]="form.get('stok')" />
          </div>
        </div>

        @if (errorMessage()) {
          <p class="text-sm text-danger">{{ errorMessage() }}</p>
        }

        <div class="flex gap-3 pt-2">
          <button
            type="button"
            (click)="router.navigate(['/barang'])"
            class="flex-1 py-2.5 rounded-card border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            Batal
          </button>
          <button
            type="submit"
            [disabled]="form.invalid || isSaving()"
            class="flex-1 bg-primary text-white py-2.5 rounded-card font-medium hover:bg-primary/90 disabled:opacity-50"
          >
            {{ isSaving() ? 'Menyimpan...' : 'Simpan' }}
          </button>
        </div>
      </form>
    </div>
  `,
})
export class BarangFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private barangService = inject(BarangService);
  private route = inject(ActivatedRoute);
  router = inject(Router);

  isEditMode = signal(false);
  isSaving = signal(false);
  errorMessage = signal<string | null>(null);
  private barangId: number | null = null;

  form = this.fb.group({
    kodeBarang: ['', [Validators.required, Validators.maxLength(50), noWhitespaceValidator()]],
    namaBarang: ['', [Validators.required, Validators.maxLength(150), noWhitespaceValidator()]],
    kategori: ['', Validators.required],
    satuan: ['', Validators.required],
    harga: [0, [Validators.required, Validators.min(0)]],
    stok: [0, [Validators.min(0)]],
  });

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEditMode.set(true);
      this.barangId = Number(idParam);
      this.loadBarang(this.barangId);
    }
  }

  private loadBarang(id: number): void {
    this.barangService.getById(id).subscribe({
      next: (res) => {
        this.form.patchValue({
          kodeBarang: res.data.kodeBarang,
          namaBarang: res.data.namaBarang,
          kategori: res.data.kategori,
          satuan: res.data.satuan,
          harga: res.data.harga,
          stok: res.data.stok,
        });
      },
      error: () => this.errorMessage.set('Gagal memuat data barang.'),
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    this.isSaving.set(true);
    this.errorMessage.set(null);

    const payload = this.form.getRawValue() as {
      kodeBarang: string;
      namaBarang: string;
      kategori: string;
      satuan: string;
      harga: number;
      stok: number;
    };

    const request$ =
      this.isEditMode() && this.barangId
        ? this.barangService.update(this.barangId, payload)
        : this.barangService.create(payload);

    request$.subscribe({
      next: () => {
        this.isSaving.set(false);
        this.router.navigate(['/barang']);
      },
      error: (err) => {
        this.isSaving.set(false);
        this.errorMessage.set(err.error?.message ?? 'Gagal menyimpan barang.');
      },
    });
  }
}
