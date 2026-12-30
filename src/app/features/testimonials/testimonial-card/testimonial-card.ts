import { Component, computed, input } from '@angular/core';
import { Icon } from '@shared/ui/icon/icon';
import { Testimonial } from '../testimonial.model';

@Component({
  selector: 'app-testimonial-card',
  imports: [Icon],
  host: { class: 'glass', '[class.is-new]': 'testimonial().isNew' },
  templateUrl: './testimonial-card.html',
  styleUrl: './testimonial-card.scss',
})
export class TestimonialCard {
  readonly testimonial = input.required<Testimonial>();

  protected readonly stars = computed(() => {
    const { rating } = this.testimonial();
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  });
}
