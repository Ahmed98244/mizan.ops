import { Component, inject } from '@angular/core';
import { LanguageService } from '../../core/i18n/language.service';
import { LogoMark } from '../../shared/logo-mark';

@Component({
  selector: 'app-footer',
  imports: [LogoMark],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  protected readonly t = inject(LanguageService).t;
  protected readonly year = new Date().getFullYear();
}
