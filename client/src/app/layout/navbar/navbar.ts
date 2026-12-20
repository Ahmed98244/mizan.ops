import { Component, inject, signal } from '@angular/core';
import { LanguageService } from '../../core/i18n/language.service';
import { ThemeService } from '../../core/theme.service';
import { LogoMark } from '../../shared/logo-mark';

@Component({
  selector: 'app-navbar',
  imports: [LogoMark],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  protected readonly themes = inject(ThemeService);
  protected readonly language = inject(LanguageService);
  protected readonly t = this.language.t;
  protected readonly menuOpen = signal(false);

  // Same order as nav.links in the translation files.
  protected readonly hrefs = ['#product', '#how', '#sectors', '#results', '#about'];
}
