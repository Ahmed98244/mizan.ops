import { Component, inject } from '@angular/core';
import { LanguageService } from '../../core/i18n/language.service';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-how-it-works',
  imports: [RevealDirective],
  templateUrl: './how-it-works.html',
  styleUrl: './how-it-works.css',
})
export class HowItWorks {
  protected readonly t = inject(LanguageService).t;

  // Same order as how.steps in the translation files.
  protected readonly icons = ['ti-plug-connected', 'ti-cpu', 'ti-checklist'];
}
