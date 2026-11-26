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
          @for (system of systems; track system) {
            <li class="en" lang="en">{{ system }}</li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    .list { list-style: none; display: flex; flex-wrap: wrap; justify-content: center; gap: 14px; }
    li {
      padding: 14px 26px; border-radius: 14px; border: 1px solid var(--line2); background: var(--card);
      font-weight: 700; font-size: 17px; color: var(--chip-text);
    }
  `,
})
export class Integrations {
  protected readonly t = inject(LanguageService).t;
  protected readonly systems = ['SAP', 'Oracle', 'Microsoft Dynamics', 'Odoo', 'SQL Server', 'PostgreSQL', 'Excel', 'REST API'];
}
