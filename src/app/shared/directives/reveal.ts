import {
  afterNextRender,
  DestroyRef,
  Directive,
  ElementRef,
  inject,
  input,
  signal,
} from '@angular/core';

const STEP_MS = 80;

/**
 * Brings an element in the first time it scrolls into view. `[appReveal]="2"` staggers it by two
 * steps, `revealFrom` swings it in from one side. The movement itself is in styles/_motion.scss.
 */
@Directive({
  selector: '[appReveal]',
  host: {
    class: 'reveal',
    '[class.is-revealed]': 'revealed()',
    '[class.reveal--left]': "revealFrom() === 'left'",
    '[class.reveal--right]': "revealFrom() === 'right'",
    '[style.--reveal-delay]': 'delay()',
  },
})
export class Reveal {
  readonly delay = input(null, {
    alias: 'appReveal',
    transform: (steps: number | '') => (steps ? `${steps * STEP_MS}ms` : null),
  });

  readonly revealFrom = input<'below' | 'left' | 'right'>('below');

  protected readonly revealed = signal(false);

  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            this.revealed.set(true);
            observer.disconnect();
          }
        },
        { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
      );
      observer.observe(element);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
