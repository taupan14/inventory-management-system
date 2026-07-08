// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { inject } from '@angular/core';
import { authGuard } from './guards/auth.guard';
import { roleGuard } from './guards/role.guard';
import { Role } from './models/user.model';
import { AuthService } from './services/auth.service';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: () => {
      const authService = inject(AuthService);
      return authService.isLoggedIn() ? '/dashboard' : '/login';
    },
  },
  {
    path: '',
    loadComponent: () =>
      import('./layouts/auth-layout/auth-layout.component').then((m) => m.AuthLayoutComponent),
    children: [
      {
        path: 'login',
        loadComponent: () =>
          import('./pages/auth/login/login.component').then((m) => m.LoginComponent),
      },
      {
        path: 'register',
        loadComponent: () =>
          import('./pages/auth/register/register.component').then((m) => m.RegisterComponent),
      },
    ],
  },
  {
    path: '',
    loadComponent: () =>
      import('./layouts/main-layout/main-layout.component').then((m) => m.MainLayoutComponent),
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./pages/dashboard/dashboard.component').then((m) => m.DashboardComponent),
      },
      {
        path: 'barang',
        loadComponent: () =>
          import('./pages/barang/barang-list/barang-list.component').then(
            (m) => m.BarangListComponent,
          ),
      },
      {
        path: 'barang/tambah',
        loadComponent: () =>
          import('./pages/barang/barang-form/barang-form.component').then(
            (m) => m.BarangFormComponent,
          ),
      },
      {
        path: 'barang/edit/:id',
        loadComponent: () =>
          import('./pages/barang/barang-form/barang-form.component').then(
            (m) => m.BarangFormComponent,
          ),
      },
      {
        path: 'barang-masuk',
        loadComponent: () =>
          import('./pages/barang-masuk/barang-masuk.component').then((m) => m.BarangMasukComponent),
      },
      {
        path: 'barang-keluar',
        loadComponent: () =>
          import('./pages/barang-keluar/barang-keluar.component').then(
            (m) => m.BarangKeluarComponent,
          ),
      },
      {
        path: 'users',
        loadComponent: () =>
          import('./pages/dashboard/dashboard.component').then((m) => m.DashboardComponent),
        canActivate: [roleGuard],
        data: { roles: [Role.ADMIN] },
      },
    ],
  },
  {
    path: '**',
    loadComponent: () =>
      import('./pages/not-found/not-found.component').then((m) => m.NotFoundComponent),
  },
];
