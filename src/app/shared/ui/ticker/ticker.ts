import { Component, computed, input } from '@angular/core';

const SECONDS_PER_ITEM = 3;

/** An endless strip of words. Decorative: say the same thing in real content somewhere else. */
@Component({
  selector: 'app-ticker',
  host: { 'aria-hidden': 'true' },
  template: `
    <div class="ticker__track" [style.--ticker-duration]="duration()">
      <!-- Two identical halves: the loop restarts exactly when the second one takes the first one's place. -->
      @for (half of [1, 2]; track half) {
        <div class="ticker__half">
          @for (item of items(); track item) {
            <span class="ticker__item">{{ item }}</span>
          }
        </div>
      }
    </div>
  `,
  styleUrl: './ticker.scss',
})
export class Ticker {
  readonly items = input.required<readonly string[]>();

  /** Longer lists take longer, so the strip always moves at the same speed. */
  protected readonly duration = computed(() => `${this.items().length * SECONDS_PER_ITEM}s`);
}
