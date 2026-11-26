import { Component, inject } from '@angular/core';
import { LanguageService } from '../../core/i18n/language.service';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-modules',
  imports: [RevealDirective],
  templateUrl: './modules.html',
  styleUrl: './modules.css',
})
export class Modules {
  protected readonly t = inject(LanguageService).t;

  // Same order as modules.items in the translation files.
  protected readonly meta = [
    { icon: 'ti-calendar-stats', tone: 'green', tag: 'Scheduling' },
    { icon: 'ti-packages', tone: 'blue', tag: 'Lot Sizing' },
    { icon: 'ti-route', tone: 'violet', tag: 'Distribution' },
    { icon: 'ti-chart-dots-3', tone: 'gold', tag: 'Forecast & What-if' },
  ];
}
