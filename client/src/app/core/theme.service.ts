import { DOCUMENT, Injectable, inject, signal } from '@angular/core';

export type Theme = 'dark' | 'light';

const STORAGE_KEY = 'mizan-theme';
const THEME_COLORS: Record<Theme, string> = { dark: '#060912', light: '#f6f8fc' };

/**
 * Light/dark theme switch. The initial theme is applied by the inline script in index.html
 * (saved choice, else device preference) so the page never flashes the wrong colors.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly doc = inject(DOCUMENT);

  readonly theme = signal<Theme>(
    this.doc.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark',
  );

  toggle(): void {
    this.set(this.theme() === 'dark' ? 'light' : 'dark');
  }

  set(theme: Theme): void {
    this.theme.set(theme);
    this.doc.documentElement.setAttribute('data-theme', theme);
    this.doc.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme]);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Storage blocked (private mode): the choice still applies for this visit.
    }
  }
}
