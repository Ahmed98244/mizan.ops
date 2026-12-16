import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DemoRequestService } from '../../core/demo-request.service';
import { LanguageService } from '../../core/i18n/language.service';
import { RevealDirective } from '../../shared/reveal.directive';

type Status = 'idle' | 'sending' | 'sent' | 'error';
type Field = 'fullName' | 'jobTitle' | 'email' | 'company' | 'sector';

@Component({
  selector: 'app-demo-cta',
  imports: [ReactiveFormsModule, RevealDirective],
  templateUrl: './demo-cta.html',
  styleUrl: './demo-cta.css',
})
export class DemoCta {
  private readonly api = inject(DemoRequestService);
  protected readonly t = inject(LanguageService).t;

  protected readonly status = signal<Status>('idle');
  // Kept as a kind (not text) so the message follows a language switch.
  protected readonly errorKind = signal<'rateLimit' | 'generic'>('generic');

  // Stored values sent to the API; labels come from demo.sectors (same order).
  // WhatsApp shortcut for visitors who prefer to talk right away.
  protected readonly whatsappUrl = 'https://wa.me/966546057561';

  protected readonly sectorValues = ['food', 'chemicals', 'plastics', 'pharma', 'metals', 'other'];

  protected readonly form = inject(FormBuilder).nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    jobTitle: ['', Validators.maxLength(100)],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(200)]],
    company: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(150)]],
    sector: [''],
  });

  protected showError(field: Field): boolean {
    const control = this.form.controls[field];
    return control.invalid && control.touched;
  }

  protected submit(): void {
    if (this.status() === 'sending') return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.status.set('sending');
    const value = this.form.getRawValue();
    this.api
      .submit({
        fullName: value.fullName.trim(),
        jobTitle: value.jobTitle.trim() || null,
        email: value.email.trim(),
        company: value.company.trim(),
        sector: value.sector || null,
      })
      .subscribe({
        next: () => {
          this.form.reset();
          this.status.set('sent');
        },
        error: (err: unknown) => {
          this.errorKind.set(err instanceof HttpErrorResponse && err.status === 429 ? 'rateLimit' : 'generic');
          this.status.set('error');
        },
      });
  }
}
