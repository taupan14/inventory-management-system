// src/app/components/shared/pagination/pagination.component.ts
import { Component, input, output } from '@angular/core';
import { LucideChevronLeft, LucideChevronRight } from '@lucide/angular';

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [LucideChevronLeft, LucideChevronRight],
  template: `
    <div class="flex items-center justify-between mt-4">
      <p class="text-sm text-slate-500 dark:text-slate-400">
        Halaman {{ currentPage() + 1 }} dari {{ totalPages() }}
      </p>
      <div class="flex gap-2">
        <button
          (click)="prev()"
          [disabled]="currentPage() === 0"
          class="p-2 rounded-card border border-slate-300 dark:border-slate-700
           text-slate-700 dark:text-slate-200
           disabled:opacity-40
           hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <svg lucideChevronLeft [size]="16"></svg>
        </button>

        <button
          (click)="next()"
          [disabled]="currentPage() >= totalPages() - 1"
          class="p-2 rounded-card border border-slate-300 dark:border-slate-700
           text-slate-700 dark:text-slate-200
           disabled:opacity-40
           hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <svg lucideChevronRight [size]="16"></svg>
        </button>
      </div>
    </div>
  `,
})
export class PaginationComponent {
  currentPage = input.required<number>();
  totalPages = input.required<number>();
  pageChange = output<number>();

  prev(): void {
    if (this.currentPage() > 0) this.pageChange.emit(this.currentPage() - 1);
  }

  next(): void {
    if (this.currentPage() < this.totalPages() - 1) this.pageChange.emit(this.currentPage() + 1);
  }
}
