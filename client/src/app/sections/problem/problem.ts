import { Component, inject } from '@angular/core';
import { LanguageService } from '../../core/i18n/language.service';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-problem',
  imports: [RevealDirective],
  templateUrl: './problem.html',
  styleUrl: './problem.css',
})
export class Problem {
  protected readonly t = inject(LanguageService).t;
}
