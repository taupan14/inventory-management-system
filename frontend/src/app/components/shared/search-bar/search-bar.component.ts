// src/app/components/shared/search-bar/search-bar.component.ts
import { Component, output, OnDestroy } from '@angular/core';
import { LucideSearch } from '@lucide/angular';
import { Subject, debounceTime, distinctUntilChanged } from 'rxjs';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [LucideSearch],
  template: `
    <div class="relative">
      <svg
        lucideSearch
        [size]="16"
        class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
      ></svg>
      <input
        type="text"
        placeholder="Cari nama atau kode barang..."
        (input)="onInput($event)"
        class="w-full pl-9 pr-3 py-2 rounded-card border border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
      />
    </div>
  `,
})
export class SearchBarComponent implements OnDestroy {
  search = output<string>();
  private input$ = new Subject<string>();

  constructor() {
    // Debounce 400ms -- setara useDebounce hook di rencana React lama
    this.input$
      .pipe(debounceTime(400), distinctUntilChanged())
      .subscribe((value) => this.search.emit(value));
  }

  onInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.input$.next(value);
  }

  ngOnDestroy(): void {
    this.input$.complete();
  }
}
