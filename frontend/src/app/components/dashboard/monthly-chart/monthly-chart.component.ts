// src/app/components/dashboard/monthly-chart/monthly-chart.component.ts
import { Component, input, computed, inject } from '@angular/core';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration } from 'chart.js';
import { ThemeService } from '../../../services/theme.service';

const NAMA_BULAN = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
];

@Component({
  selector: 'app-monthly-chart',
  standalone: true,
  imports: [BaseChartDirective],
  template: `
    <div class="bg-white dark:bg-slate-900 rounded-card shadow-sm p-5">
      <h3 class="font-semibold text-slate-800 dark:text-white mb-4">
        Grafik Barang Masuk & Keluar Bulanan
      </h3>
      <div style="height: 280px">
        <canvas baseChart [data]="chartData()" [options]="chartOptions()" type="bar"> </canvas>
      </div>
    </div>
  `,
})
export class MonthlyChartComponent {
  private themeService = inject(ThemeService);

  masukData = input.required<Record<number, number>>();
  keluarData = input.required<Record<number, number>>();

  chartData = computed<ChartConfiguration<'bar'>['data']>(() => {
    const masuk = this.masukData();
    const keluar = this.keluarData();

    return {
      labels: NAMA_BULAN,
      datasets: [
        {
          label: 'Barang Masuk',
          data: NAMA_BULAN.map((_, i) => masuk[i + 1] ?? 0),
          backgroundColor: '#22C55E',
          borderRadius: 4,
        },
        {
          label: 'Barang Keluar',
          data: NAMA_BULAN.map((_, i) => keluar[i + 1] ?? 0),
          backgroundColor: '#EF4444',
          borderRadius: 4,
        },
      ],
    };
  });

  // computed() ini re-evaluasi otomatis setiap kali ThemeService.isDarkMode berubah,
  // sehingga chart langsung berganti warna teks TANPA perlu reload halaman.
  chartOptions = computed<ChartConfiguration<'bar'>['options']>(() => {
    const isDark = this.themeService.isDarkMode();
    const textColor = isDark ? '#CBD5E1' : '#475569'; // slate-300 vs slate-600
    const gridColor = isDark ? '#33415580' : '#E2E8F080'; // slate-700/slate-200 dengan alpha

    return {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: { color: textColor },
        },
      },
      scales: {
        x: {
          ticks: { color: textColor },
          grid: { color: gridColor },
        },
        y: {
          beginAtZero: true,
          ticks: { color: textColor, precision: 0 },
          grid: { color: gridColor },
        },
      },
    };
  });
}
