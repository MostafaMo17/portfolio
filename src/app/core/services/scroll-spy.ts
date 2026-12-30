import { DestroyRef, DOCUMENT, inject, Service, signal } from '@angular/core';

/** Tracks which page section the visitor is reading. */
@Service()
export class ScrollSpy {
  private readonly document = inject(DOCUMENT);
  private readonly active = signal('hero');
  private observer?: IntersectionObserver;

  readonly activeId = this.active.asReadonly();

  constructor() {
    inject(DestroyRef).onDestroy(() => this.observer?.disconnect());
  }

  /** Browser only: call it from `afterNextRender`. */
  observe(ids: readonly string[]): void {
    this.observer?.disconnect();
    // A thin line at 35% of the viewport height: whichever section crosses it is active.
    // A ratio threshold would fail for sections taller than the screen.
    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) this.active.set(entry.target.id);
        }
      },
      { rootMargin: '-35% 0px -64% 0px' },
    );
    for (const id of ids) {
      const section = this.document.getElementById(id);
      if (section) this.observer.observe(section);
    }
  }

  setActive(id: string): void {
    this.active.set(id);
  }
}
