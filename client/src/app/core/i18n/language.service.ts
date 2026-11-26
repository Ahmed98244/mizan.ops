import { DOCUMENT, Injectable, computed, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ar } from './ar';
import { en } from './en';

export type Lang = 'ar' | 'en';

const STORAGE_KEY = 'mizan-lang';
const DICTIONARIES = { ar, en };

/**
 * Arabic/English switch. Arabic is the default; a visitor's choice is remembered.
 * The inline script in index.html applies a saved choice before the page paints.
 */
@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly doc = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  readonly lang = signal<Lang>(this.doc.documentElement.getAttribute('lang') === 'en' ? 'en' : 'ar');
  readonly t = computed(() => DICTIONARIES[this.lang()]);

  constructor() {
    this.apply();
  }

  toggle(): void {
    this.set(this.lang() === 'ar' ? 'en' : 'ar');
  }

  set(lang: Lang): void {
    this.lang.set(lang);
    this.apply();
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Storage blocked (private mode): the choice still applies for this visit.
    }
  }

  private apply(): void {
    const root = this.doc.documentElement;
    root.setAttribute('lang', this.lang());
    root.setAttribute('dir', this.lang() === 'ar' ? 'rtl' : 'ltr');
    this.title.setTitle(this.t().meta.title);
    this.meta.updateTag({ name: 'description', content: this.t().meta.description });
  }
}
