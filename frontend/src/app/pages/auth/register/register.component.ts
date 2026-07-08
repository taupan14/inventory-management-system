// src/app/pages/auth/register/register.component.ts
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="w-full max-w-sm bg-white dark:bg-slate-900 p-8 rounded-card shadow-sm">
      <h1 class="text-xl font-bold text-slate-800 dark:text-white mb-6">Buat Akun Baru</h1>

      <form [formGroup]="form" (ngSubmit)="onSubmit()" class="space-y-4">
        <div>
          <label class="text-sm font-medium text-slate-600 dark:text-slate-300">Nama</label>
          <input
            type="text"
            formControlName="nama"
            class="w-full mt-1 px-3 py-2 rounded-card border border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div>
          <label class="text-sm font-medium text-slate-600 dark:text-slate-300">Email</label>
          <input
            type="email"
            formControlName="email"
            class="w-full mt-1 px-3 py-2 rounded-card border border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div>
          <label class="text-sm font-medium text-slate-600 dark:text-slate-300">Password</label>
          <input
            type="password"
            formControlName="password"
            class="w-full mt-1 px-3 py-2 rounded-card border border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <p class="text-xs text-slate-400 mt-1">Minimal 6 karakter</p>
        </div>

        @if (errorMessage()) {
          <p class="text-sm text-danger">{{ errorMessage() }}</p>
        }

        <button
          type="submit"
          [disabled]="form.invalid || isLoading()"
          class="w-full bg-primary text-white py-2.5 rounded-card font-medium hover:bg-primary/90 transition disabled:opacity-50"
        >
          {{ isLoading() ? 'Memproses...' : 'Daftar' }}
        </button>
      </form>

      <p class="text-sm text-slate-500 mt-4 text-center">
        Sudah punya akun? <a routerLink="/login" class="text-primary font-medium">Masuk</a>
      </p>
    </div>
  `,
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  isLoading = signal(false);
  errorMessage = signal<string | null>(null);

  form = this.fb.group({
    nama: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  onSubmit(): void {
    if (this.form.invalid) return;

    this.isLoading.set(true);
    this.errorMessage.set(null);

    this.authService
      .register(this.form.getRawValue() as { nama: string; email: string; password: string })
      .subscribe({
        next: () => {
          this.isLoading.set(false);
          this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          this.isLoading.set(false);
          this.errorMessage.set(err.error?.message ?? 'Registrasi gagal.');
        },
      });
  }
}
