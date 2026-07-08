// src/app/components/dashboard/recent-activity/recent-activity.component.ts
import { Component, input } from '@angular/core';
import { LucideDynamicIcon, LucideArrowDownToLine, LucideArrowUpFromLine } from '@lucide/angular';
import { Aktivitas } from '../../../models/dashboard.model';

@Component({
  selector: 'app-recent-activity',
  standalone: true,
  imports: [LucideDynamicIcon],
  template: `
    <div class="bg-white dark:bg-slate-900 rounded-card shadow-sm p-5">
      <h3 class="font-semibold text-slate-800 dark:text-white mb-4">Aktivitas Terbaru</h3>

      @if (items().length === 0) {
        <p class="text-sm text-slate-400">Belum ada aktivitas.</p>
      } @else {
        <ul class="space-y-4">
          @for (item of items(); track $index) {
            <li class="flex items-start gap-3 text-sm">
              <div
                class="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                [class]="
                  item.tipe === 'MASUK' ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'
                "
              >
                <svg
                  [lucideIcon]="item.tipe === 'MASUK' ? ArrowDownToLine : ArrowUpFromLine"
                  [size]="14"
                ></svg>
              </div>
              <div class="flex-1">
                <p class="text-slate-700 dark:text-slate-200">
                  <span class="font-medium">{{ item.namaUser }}</span>
                  {{ item.tipe === 'MASUK' ? 'menambahkan' : 'mengeluarkan' }}
                  <span class="font-medium">{{ item.jumlah }}</span> {{ item.namaBarang }}
                </p>
                <p class="text-xs text-slate-400 mt-0.5">{{ formatWaktu(item.waktu) }}</p>
              </div>
            </li>
          }
        </ul>
      }
    </div>
  `,
})
export class RecentActivityComponent {
  items = input.required<Aktivitas[]>();
  readonly ArrowDownToLine = LucideArrowDownToLine;
  readonly ArrowUpFromLine = LucideArrowUpFromLine;

  formatWaktu(iso: string): string {
    const date = new Date(iso);
    return date.toLocaleString('id-ID', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  }
}
