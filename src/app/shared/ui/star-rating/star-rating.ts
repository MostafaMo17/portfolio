import { Component, computed, model, signal } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';

const LABELS: Readonly<Record<number, string>> = {
  1: '1.0 (Needs Improvement)',
  2: '2.0 (Fair)',
  3: '3.0 (Good Collaboration)',
  4: '4.0 (Great Experience)',
  5: '5.0 (Exceptional)',
};

/** Five-star picker that works as a signal form control: `<app-star-rating [formField]="f.rating" />`. */
@Component({
  selector: 'app-star-rating',
  host: { role: 'radiogroup', 'aria-label': 'Rating' },
  template: `
    @for (star of stars; track star) {
      <button
        type="button"
        class="star-btn"
        role="radio"
        [class.is-active]="star <= shown()"
        [attr.aria-checked]="star === value()"
        [attr.aria-label]="star === 1 ? '1 star' : star + ' stars'"
        (mouseenter)="hovered.set(star)"
        (mouseleave)="hovered.set(null)"
        (click)="value.set(star)"
      >
        ★
      </button>
    }
    <span class="star-label">{{ label() }}</span>
  `,
  styleUrl: './star-rating.scss',
})
export class StarRating implements FormValueControl<number> {
  readonly value = model(5);

  protected readonly stars = [1, 2, 3, 4, 5];
  protected readonly hovered = signal<number | null>(null);
  protected readonly shown = computed(() => this.hovered() ?? this.value());
  protected readonly label = computed(() => LABELS[this.shown()]);
}
