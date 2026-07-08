// src/app/pages/dashboard/dashboard.component.ts
import { Component, inject, signal, OnInit } from '@angular/core';
import {
  LucidePackage,
  LucideBoxes,
  LucideArrowDownToLine,
  LucideArrowUpFromLine,
  LucideLayers,
  LucideTriangleAlert,
} from '@lucide/angular';
import { DashboardService } from '../../services/dashboard.service';
import { DashboardData } from '../../models/dashboard.model';
import { StatCardComponent } from '../../components/dashboard/stat-card/stat-card.component';
import { MonthlyChartComponent } from '../../components/dashboard/monthly-chart/monthly-chart.component';
import { LowStockAlertComponent } from '../../components/dashboard/low-stock-alert/low-stock-alert.component';
import { RecentActivityComponent } from '../../components/dashboard/recent-activity/recent-activity.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    StatCardComponent,
    MonthlyChartComponent,
    LowStockAlertComponent,
    RecentActivityComponent,
  ],
  template: `
    <div class="space-y-6">
      <h1 class="text-xl font-bold text-slate-800 dark:text-white">Dashboard</h1>
      @if (isLoading()) {
        <p class="text-sm text-slate-400 text-center py-10">Memuat dashboard...</p>
      } @else if (data(); as d) {
        <div class="grid grid-cols-2 lg:grid-cols-3 gap-4">
          <app-stat-card
            label="Total Barang"
            [value]="d.totalBarang"
            [icon]="Package"
            accentColor="#2563EB"
            accentBg="#2563EB1A"
          />
          <app-stat-card
            label="Total Stok"
            [value]="d.totalStok"
            [icon]="Boxes"
            accentColor="#64748B"
            accentBg="#64748B1A"
          />
          <app-stat-card
            label="Jenis Barang"
            [value]="d.jumlahJenisBarang"
            [icon]="Layers"
            accentColor="#2563EB"
            accentBg="#2563EB1A"
          />
          <app-stat-card
            label="Barang Masuk Bulan Ini"
            [value]="d.totalBarangMasukBulanIni"
            [icon]="ArrowDownToLine"
            accentColor="#22C55E"
            accentBg="#22C55E1A"
          />
          <app-stat-card
            label="Barang Keluar Bulan Ini"
            [value]="d.totalBarangKeluarBulanIni"
            [icon]="ArrowUpFromLine"
            accentColor="#EF4444"
            accentBg="#EF44441A"
          />
          <app-stat-card
            label="Barang Hampir Habis"
            [value]="d.barangHampirHabis.length"
            [icon]="AlertTriangle"
            accentColor="#EF4444"
            accentBg="#EF44441A"
          />
        </div>
        <app-monthly-chart
          [masukData]="d.grafikBarangMasukBulanan"
          [keluarData]="d.grafikBarangKeluarBulanan"
        />
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
          <app-low-stock-alert [items]="d.barangHampirHabis" />
          <app-recent-activity [items]="d.aktivitasTerbaru" />
        </div>
      }
    </div>
  `,
})
export class DashboardComponent implements OnInit {
  private dashboardService = inject(DashboardService);

  readonly Package = LucidePackage;
  readonly Boxes = LucideBoxes;
  readonly ArrowDownToLine = LucideArrowDownToLine;
  readonly ArrowUpFromLine = LucideArrowUpFromLine;
  readonly Layers = LucideLayers;
  readonly AlertTriangle = LucideTriangleAlert;

  data = signal<DashboardData | null>(null);
  isLoading = signal(true);

  ngOnInit(): void {
    this.dashboardService.getDashboard().subscribe({
      next: (res) => {
        this.data.set(res.data);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false),
    });
  }
}
