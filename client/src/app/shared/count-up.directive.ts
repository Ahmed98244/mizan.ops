import { Directive, ElementRef, OnDestroy, OnInit, inject, input } from '@angular/core';

/** Counts from 0 up to the target number once the element is visible. */
@Directive({ selector: '[appCountUp]' })
export class CountUpDirective implements OnInit, OnDestroy {
  readonly appCountUp = input.required<number>();
  readonly suffix = input('');
  readonly durationMs = input(1600);

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private observer?: IntersectionObserver;
  private frame = 0;

  ngOnInit(): void {
    if (typeof IntersectionObserver === 'undefined') {
      this.render(this.appCountUp());
      return;
    }
    this.render(0);
    this.observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        this.observer?.disconnect();
        this.animate();
      }
    });
    this.observer.observe(this.el.nativeElement);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    cancelAnimationFrame(this.frame);
  }

  private animate(): void {
    const start = performance.now();
    const step = (now: number) => {
      const p = Math.min((now - start) / this.durationMs(), 1);
      this.render(Math.round(this.appCountUp() * (1 - Math.pow(1 - p, 3))));
      if (p < 1) this.frame = requestAnimationFrame(step);
    };
    this.frame = requestAnimationFrame(step);
  }

  private render(value: number): void {
    this.el.nativeElement.textContent = `${value}${this.suffix()}`;
  }
}
