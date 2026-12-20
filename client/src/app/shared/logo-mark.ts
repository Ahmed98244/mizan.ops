import { Component } from '@angular/core';

let nextId = 0;

/** The mizan.ops mark: an M whose middle is a rising check mark. The legs take the text colour. */
@Component({
  selector: 'app-logo-mark',
  template: `
    <svg viewBox="0 0 100 102" aria-hidden="true">
      <defs>
        <linearGradient [attr.id]="gradientId" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stop-color="var(--a2)" />
          <stop offset="0.85" stop-color="var(--a1)" />
        </linearGradient>
      </defs>
      <path fill="currentColor" d="M8 53 26 71V100H8ZM74 51 92 33V100H74Z" />
      <path [attr.fill]="'url(#' + gradientId + ')'" d="M8 20 41 53 92 2V26L41 77 8 44Z" />
    </svg>
  `,
  styles: `
    :host { display: block; flex-shrink: 0; width: 38px; height: 38px; color: var(--text); }
    svg { display: block; width: 100%; height: 100%; }
  `,
})
export class LogoMark {
  protected readonly gradientId = `logo-mark-${nextId++}`;
}
