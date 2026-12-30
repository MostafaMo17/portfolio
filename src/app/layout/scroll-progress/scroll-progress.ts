import { afterNextRender, Component, DestroyRef, ElementRef, inject } from '@angular/core';

/** The thin line at the top of the window that fills up as the page is read. */
@Component({
  selector: 'app-scroll-progress',
  host: { 'aria-hidden': 'true' },
  template: '',
  styleUrl: './scroll-progress.scss',
})
export class ScrollProgress {
  constructor() {
    const bar = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      // Written straight to the element: nothing else depends on it, so a scroll event does not
      // need a round of change detection.
      const update = () => {
        const { scrollHeight, clientHeight, scrollTop } = document.documentElement;
        const distance = scrollHeight - clientHeight;
        bar.style.transform = `scaleX(${distance > 0 ? Math.min(scrollTop / distance, 1) : 0})`;
      };
      const pageSize = new ResizeObserver(update);
      pageSize.observe(document.body);
      window.addEventListener('scroll', update, { passive: true });
      destroyRef.onDestroy(() => {
        pageSize.disconnect();
        window.removeEventListener('scroll', update);
      });
    });
  }
}
