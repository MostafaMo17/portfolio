import { afterNextRender, Component, DestroyRef, inject, signal } from '@angular/core';
import { Icon } from '@shared/ui/icon/icon';

const SHOW_AFTER_PX = 380;

@Component({
  selector: 'app-back-to-top',
  imports: [Icon],
  template: `
    <button
      type="button"
      class="back-to-top"
      aria-label="Back to top"
      [class.is-visible]="visible()"
      (click)="scrollToTop()"
    >
      <app-icon name="chevronUp" [strokeWidth]="2.5" />
    </button>
  `,
  styleUrl: './back-to-top.scss',
})
export class BackToTop {
  protected readonly visible = signal(false);

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      // Registered by hand so that only a change of `visible` triggers change detection,
      // not every scroll event.
      const update = () => this.visible.set(window.scrollY > SHOW_AFTER_PX);
      window.addEventListener('scroll', update, { passive: true });
      destroyRef.onDestroy(() => window.removeEventListener('scroll', update));
      update();
    });
  }

  protected scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
