// src/app/layouts/topbar/topbar.component.ts
import { Component, inject } from '@angular/core';
import { LucideSun, LucideMoon } from '@lucide/angular';
import { AuthService } from '../../services/auth.service';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [LucideSun, LucideMoon],
  template: `
    <header
      class="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-end px-6 gap-4"
    >
      <button
        (click)="themeService.toggle()"
        class="p-2 rounded-card hover:bg-slate-100 dark:hover:bg-slate-800 transition text-slate-600 dark:text-slate-300"
      >
        @if (themeService.isDarkMode()) {
          <svg lucideSun [size]="18"></svg>
        } @else {
          <svg lucideMoon [size]="18"></svg>
        }
      </button>

      <div class="flex items-center gap-3">
        <div
          class="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center text-sm font-semibold"
        >
          {{ initial() }}
        </div>
        <span class="text-sm font-medium text-slate-700 dark:text-slate-200">{{
          authService.getNama()
        }}</span>
      </div>
    </header>
  `,
})
export class TopbarComponent {
  authService = inject(AuthService);
  themeService = inject(ThemeService);

  initial(): string {
    const nama = this.authService.getNama();
    return nama ? nama.charAt(0).toUpperCase() : '?';
  }
}
