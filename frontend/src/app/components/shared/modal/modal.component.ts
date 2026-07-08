// src/app/components/shared/modal/modal.component.ts
import { Component, input, output } from '@angular/core';
import { LucideX } from '@lucide/angular';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [LucideX],
  template: `
    @if (visible()) {
      <div class="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
        <div class="bg-white dark:bg-slate-900 rounded-card shadow-lg w-full max-w-md">
          <div
            class="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800"
          >
            <h3 class="font-semibold text-slate-800 dark:text-white">{{ title() }}</h3>
            <button
              (click)="close.emit()"
              class="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <svg lucideX [size]="18"></svg>
            </button>
          </div>
          <div class="p-6">
            <ng-content />
          </div>
        </div>
      </div>
    }
  `,
})
export class ModalComponent {
  visible = input.required<boolean>();
  title = input<string>('');
  close = output<void>();
}
