// src/app/services/theme.service.ts
import { Injectable, signal, effect } from '@angular/core';

const THEME_KEY = 'inventory_theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  isDarkMode = signal<boolean>(this.getInitialTheme());

  constructor() {
    // effect() otomatis dijalankan ulang setiap kali isDarkMode berubah,
    // menyinkronkan class 'dark' di <html> dan menyimpan ke localStorage.
    effect(() => {
      const dark = this.isDarkMode();
      document.documentElement.classList.toggle('dark', dark);
      localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light');
    });
  }

  toggle(): void {
    this.isDarkMode.update((current) => !current);
  }

  private getInitialTheme(): boolean {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored) return stored === 'dark';
    // Fallback: ikuti preferensi sistem operasi hanya saat pertama kali (belum pernah toggle manual)
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
}
