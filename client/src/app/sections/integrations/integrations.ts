import { Component, inject } from '@angular/core';
import { LanguageService } from '../../core/i18n/language.service';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-integrations',
  imports: [RevealDirective],
  template: `
    @let i = t().integrations;
    <section>
      <div class="wrap">
        <div class="section-head" appReveal>
          <span class="eyebrow">{{ i.eyebrow }}</span>
          <h2>{{ i.title }}</h2>
          <p>{{ i.text }}</p>
        </div>
        <ul class="list" appReveal>
          @for (system of systems; track system; let n = $index) {
            <li><b class="en" lang="en">{{ system }}</b><small>{{ i.notes[n] }}</small></li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    .list { list-style: none; display: flex; flex-wrap: wrap; justify-content: center; gap: 14px; }
    li {
      padding: 14px 26px; border-radius: 14px; border: 1px solid var(--line2); background: var(--card);
      text-align: center;
    }
    b { display: block; font-size: 19px; color: var(--chip-text); }
    small { color: var(--muted); font-size: 14px; }
  `,
})
export class Integrations {
  protected readonly t = inject(LanguageService).t;

  // Only what works today. Same order as integrations.notes in the translation files.
  protected readonly systems = ['Excel', 'Odoo'];
}
