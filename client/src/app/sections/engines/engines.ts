import { Component, inject } from '@angular/core';
import { LanguageService } from '../../core/i18n/language.service';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-engines',
  imports: [RevealDirective],
  templateUrl: './engines.html',
  styleUrl: './engines.css',
})
export class Engines {
  protected readonly t = inject(LanguageService).t;

  // Same order as engines.groups and their items in the translation files.
  protected readonly meta = [
    { tone: 'green', icons: ['ti-calendar-stats', 'ti-arrows-sort', 'ti-layers-intersect', 'ti-tool', 'ti-refresh-alert'] },
    { tone: 'blue', icons: ['ti-packages', 'ti-stack-2', 'ti-truck-loading', 'ti-clock-hour-4', 'ti-shield-check'] },
    { tone: 'violet', icons: ['ti-building-factory-2', 'ti-route'] },
    { tone: 'gold', icons: ['ti-chart-line', 'ti-bolt'] },
  ];
}
