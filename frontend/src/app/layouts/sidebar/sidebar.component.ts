// src/app/layouts/sidebar/sidebar.component.ts
import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';

import {
  LucideLayoutDashboard,
  LucidePackage,
  LucideArrowDownToLine,
  LucideArrowUpFromLine,
  LucideUsers,
  LucideLogOut,
} from '@lucide/angular';

import { AuthService } from '../../services/auth.service';
import { Role } from '../../models/user.model';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [
    RouterLink,
    RouterLinkActive,
    LucideLayoutDashboard,
    LucidePackage,
    LucideArrowDownToLine,
    LucideArrowUpFromLine,
    LucideLogOut,
  ],
  template: `
    <aside
      class="w-64 h-screen bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col fixed"
    >
      <div class="p-6">
        <h1 class="text-lg font-bold text-primary">Inventory System</h1>
      </div>

      <nav class="flex-1 px-3 space-y-1">
        <a
          routerLink="/dashboard"
          routerLinkActive="bg-primary/10 text-primary"
          class="flex items-center gap-3 px-3 py-2.5 rounded-card text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        >
          <svg lucideLayoutDashboard size="18"></svg>
          <span class="text-sm font-medium">Dashboard</span>
        </a>

        <a
          routerLink="/barang"
          routerLinkActive="bg-primary/10 text-primary"
          class="flex items-center gap-3 px-3 py-2.5 rounded-card text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        >
          <svg lucidePackage size="18"></svg>
          <span class="text-sm font-medium">Barang</span>
        </a>

        <a
          routerLink="/barang-masuk"
          routerLinkActive="bg-primary/10 text-primary"
          class="flex items-center gap-3 px-3 py-2.5 rounded-card text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        >
          <svg lucideArrowDownToLine size="18"></svg>
          <span class="text-sm font-medium">Barang Masuk</span>
        </a>

        <a
          routerLink="/barang-keluar"
          routerLinkActive="bg-primary/10 text-primary"
          class="flex items-center gap-3 px-3 py-2.5 rounded-card text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        >
          <svg lucideArrowUpFromLine size="18"></svg>
          <span class="text-sm font-medium">Barang Keluar</span>
        </a>

        <!-- @if (isAdmin()) {
          <a
            routerLink="/users"
            routerLinkActive="bg-primary/10 text-primary"
            class="flex items-center gap-3 px-3 py-2.5 rounded-card text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            <svg lucideUsers size="18"></svg>
            <span class="text-sm font-medium">Kelola User</span>
          </a>
        } -->
      </nav>

      <div class="p-3 border-t border-slate-200 dark:border-slate-800">
        <button
          (click)="logout()"
          class="flex items-center gap-3 px-3 py-2.5 rounded-card text-danger hover:bg-danger/10 transition w-full"
        >
          <svg lucideLogOut size="18"></svg>
          <span class="text-sm font-medium">Logout</span>
        </button>
      </div>
    </aside>
  `,
})
export class SidebarComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  isAdmin(): boolean {
    return this.authService.currentRole() === Role.ADMIN;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
