// src/app/components/dashboard/stat-card/stat-card.component.ts
import { Component, input } from '@angular/core';
import { LucideDynamicIcon } from '@lucide/angular';
import type { LucideIcon } from '@lucide/angular';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  imports: [LucideDynamicIcon],
  template: `
    <div class="bg-white dark:bg-slate-900 rounded-card shadow-sm p-5 flex items-center gap-4">
      <div
        class="w-11 h-11 rounded-card flex items-center justify-center shrink-0"
        [style.background-color]="accentBg()"
        [style.color]="accentColor()"
      >
        <svg [lucideIcon]="icon()" [size]="20"></svg>
      </div>
      <div>
        <p class="text-xs text-slate-500 dark:text-slate-400">{{ label() }}</p>
        <p class="text-xl font-bold text-slate-800 dark:text-white">{{ value() }}</p>
      </div>
    </div>
  `,
})
export class StatCardComponent {
  label = input.required<string>();
  value = input.required<string | number>();
  icon = input.required<LucideIcon>();
  accentColor = input<string>('#2563EB');
  accentBg = input<string>('#2563EB1A'); // 10% opacity dari primary sebagai default
}
