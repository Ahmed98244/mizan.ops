import { Directive, ElementRef, OnDestroy, OnInit, inject, input, signal } from '@angular/core';

/**
 * Fades the element in when it scrolls into view.
 * The optional delay only applies to the entrance; it is cleared afterwards so hover effects stay instant.
 */
@Directive({
  selector: '[appReveal]',
  host: {
    class: 'reveal',
    '[style.transitionDelay.ms]': 'settled() ? null : revealDelay()',
    '(transitionend)': 'onTransitionEnd($event)',
  },
})
export class RevealDirective implements OnInit, OnDestroy {
  readonly revealDelay = input(0);

  protected readonly settled = signal(false);
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private observer?: IntersectionObserver;

  ngOnInit(): void {
    const element = this.el.nativeElement;
    if (typeof IntersectionObserver === 'undefined') {
      element.classList.add('in');
      this.settled.set(true);
      return;
    }
    this.observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add('in');
          this.observer?.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    this.observer.observe(element);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  protected onTransitionEnd(event: TransitionEvent): void {
    if (event.target === this.el.nativeElement && event.propertyName === 'opacity') {
      this.settled.set(true);
    }
  }
}
