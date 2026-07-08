// src/app/components/shared/field-error/field-error.component.ts
import { Component, input } from '@angular/core';
import { AbstractControl } from '@angular/forms';

const MESSAGES: Record<string, string> = {
  required: 'Field ini wajib diisi',
  email: 'Format email tidak valid',
  minlength: 'Terlalu pendek',
  maxlength: 'Terlalu panjang',
  min: 'Nilai terlalu kecil',
  futureDate: 'Tanggal tidak boleh di masa depan',
  whitespace: 'Tidak boleh hanya berisi spasi',
};

@Component({
  selector: 'app-field-error',
  standalone: true,
  template: `
    @if (control() && control()!.invalid && (control()!.dirty || control()!.touched)) {
      <p class="text-xs text-danger mt-1">{{ errorMessage() }}</p>
    }
  `,
})
export class FieldErrorComponent {
  control = input<AbstractControl | null>(null);

  errorMessage(): string {
    const errors = this.control()?.errors;
    if (!errors) return '';
    const firstKey = Object.keys(errors)[0];
    return MESSAGES[firstKey] ?? 'Input tidak valid';
  }
}
