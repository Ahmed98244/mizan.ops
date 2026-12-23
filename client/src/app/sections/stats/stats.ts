import { Component, inject } from '@angular/core';
import { LanguageService } from '../../core/i18n/language.service';
import { CountUpDirective } from '../../shared/count-up.directive';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-stats',
  imports: [RevealDirective, CountUpDirective],
  templateUrl: './stats.html',
  styleUrl: './stats.css',
})
export class Stats {
  protected readonly t = inject(LanguageService).t;

  // Facts about the platform, not customer results: add those once a real customer has them.
  // Same order as stats.labels in the translation files.
  protected readonly values = [14, 1, 0, 30];
}
