import { Component, inject } from '@angular/core';
import { LanguageService } from '../../core/i18n/language.service';
import { RevealDirective } from '../../shared/reveal.directive';

// A quote from a well-known scientist (text in the translation files). Can be swapped for a real customer quote later.
@Component({
  selector: 'app-testimonial',
  imports: [RevealDirective],
  template: `
    @let q = t().testimonial;
    <section>
      <figure class="wrap quote" appReveal>
        <i class="ti ti-quote mark" aria-hidden="true"></i>
        <blockquote>{{ q.quote }}</blockquote>
        <figcaption class="who">
          <span class="avatar" aria-hidden="true">{{ q.avatar }}</span>
          <span><b>{{ q.name }}</b><small>{{ q.title }}</small></span>
        </figcaption>
      </figure>
    </section>
  `,
  styles: `
    /* Full content width so the Arabic quote fits on one line on desktop */
    .quote { text-align: center; }
    .mark { font-size: 48px; color: var(--a1); }
    /* When it must wrap (phones, the longer English quote), keep the lines even */
    blockquote { font-size: 28px; line-height: 1.6; font-weight: 500; text-wrap: balance; }
    .who { margin-top: 26px; display: flex; gap: 12px; justify-content: center; align-items: center; text-align: start; }
    .who b { display: block; }
    .who small { color: var(--muted); }
    .avatar {
      width: 46px; height: 46px; border-radius: 50%; display: grid; place-items: center;
      background: var(--grad); color: var(--on-grad); font-weight: 700;
    }
    @media (max-width: 960px) { blockquote { font-size: 21px; } }
  `,
})
export class Testimonial {
  protected readonly t = inject(LanguageService).t;
}
