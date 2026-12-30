import {
  afterNextRender,
  Component,
  ElementRef,
  inject,
  Injector,
  signal,
  viewChild,
} from '@angular/core';
import { Reveal } from '@shared/directives/reveal';
import { Icon } from '@shared/ui/icon/icon';
import { SectionHeader } from '@shared/ui/section-header/section-header';
import { RecommendDialog } from './recommend-dialog/recommend-dialog';
import { TestimonialCard } from './testimonial-card/testimonial-card';
import { TestimonialsStore } from './testimonials-store';

@Component({
  selector: 'app-testimonials',
  imports: [Icon, RecommendDialog, Reveal, SectionHeader, TestimonialCard],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.scss',
})
export class Testimonials {
  private readonly store = inject(TestimonialsStore);
  private readonly injector = inject(Injector);
  private readonly grid = viewChild.required<ElementRef<HTMLElement>>('grid');

  protected readonly testimonials = this.store.testimonials;
  protected readonly dialogOpen = signal(false);

  constructor() {
    afterNextRender(() => this.store.restore());
  }

  protected scrollToNewest(): void {
    afterNextRender(
      () =>
        this.grid().nativeElement.firstElementChild?.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        }),
      { injector: this.injector },
    );
  }
}
