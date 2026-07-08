// src/app/pages/not-found/not-found.component.ts
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div
      class="min-h-screen flex flex-col items-center justify-center bg-bg-light dark:bg-bg-dark text-center px-4"
    >
      <h1 class="text-4xl font-bold text-primary mb-2">404</h1>
      <p class="text-slate-500 dark:text-slate-400 mb-6">Halaman yang kamu cari tidak ditemukan.</p>
      <a routerLink="/dashboard" class="text-primary font-medium hover:underline"
        >Kembali ke Dashboard</a
      >
    </div>
  `,
})
export class NotFoundComponent {}
