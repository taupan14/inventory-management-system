// src/app/components/shared/confirm-dialog/confirm-dialog.component.ts
import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  template: `
    @if (visible()) {
      <div class="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
        <div class="bg-white dark:bg-slate-900 rounded-card p-6 w-full max-w-sm shadow-lg">
          <h3 class="font-semibold text-slate-800 dark:text-white mb-2">{{ title() }}</h3>
          <p class="text-sm text-slate-500 dark:text-slate-400 mb-6">{{ message() }}</p>
          <div class="flex justify-end gap-3">
            <button
              (click)="cancel.emit()"
              class="px-4 py-2 rounded-card text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Batal
            </button>
            <button
              (click)="confirm.emit()"
              class="px-4 py-2 rounded-card bg-danger text-white hover:bg-danger/90"
            >
              Hapus
            </button>
          </div>
        </div>
      </div>
    }
  `,
})
export class ConfirmDialogComponent {
  visible = input.required<boolean>();
  title = input<string>('Konfirmasi');
  message = input<string>('Apakah kamu yakin?');
  confirm = output<void>();
  cancel = output<void>();
}
