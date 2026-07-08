// src/app/components/dashboard/low-stock-alert/low-stock-alert.component.ts
import { Component, input } from '@angular/core';
import { LucideTriangleAlert } from '@lucide/angular';
import { BarangHampirHabis } from '../../../models/dashboard.model';

@Component({
  selector: 'app-low-stock-alert',
  standalone: true,
  imports: [LucideTriangleAlert],
  template: `
    <div class="bg-white dark:bg-slate-900 rounded-card shadow-sm p-5">
      <h3 class="font-semibold text-slate-800 dark:text-white mb-4">Barang Hampir Habis</h3>
      @if (items().length === 0) {
        <p class="text-sm text-slate-400">Semua stok barang dalam kondisi aman.</p>
      } @else {
        <ul class="space-y-3">
          @for (item of items(); track item.namaBarang) {
            <li class="flex items-center justify-between text-sm">
              <span class="flex items-center gap-2 text-slate-700 dark:text-slate-200">
                <svg lucideTriangleAlert [size]="14" class="text-danger"></svg>
                {{ item.namaBarang }}
              </span>
              <span class="font-medium text-danger">{{ item.stok }} tersisa</span>
            </li>
          }
        </ul>
      }
    </div>
  `,
})
export class LowStockAlertComponent {
  items = input.required<BarangHampirHabis[]>();
}
