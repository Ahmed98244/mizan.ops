import { Component, inject } from '@angular/core';
import { LanguageService } from '../../core/i18n/language.service';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-sectors',
  imports: [RevealDirective],
  templateUrl: './sectors.html',
  styleUrl: './sectors.css',
})
export class Sectors {
  protected readonly t = inject(LanguageService).t;

  // Same order as sectors.items in the translation files.
  protected readonly icons = ['ti-cup', 'ti-flask-2', 'ti-box-seam', 'ti-pill', 'ti-building-factory', 'ti-truck-delivery'];
}
