import { computed, inject, Service, signal } from '@angular/core';
import { Formspree } from '@core/services/formspree';
import { Recommendation, Testimonial } from './testimonial.model';
import { FEATURED_TESTIMONIALS } from './testimonials.data';
import { toTestimonial } from './to-testimonial';

/** Keep this key: returning visitors already have recommendations saved under it. */
export const STORAGE_KEY = 'mustafa_custom_testimonials';

/**
 * The featured testimonials plus the ones this visitor wrote. The visitor's own are kept in
 * their browser only; Mustafa receives a copy through Formspree.
 */
@Service()
export class TestimonialsStore {
  private readonly formspree = inject(Formspree);
  private readonly submitted = signal<readonly Testimonial[]>([]);

  readonly testimonials = computed(() => [...this.submitted(), ...FEATURED_TESTIMONIALS]);

  /** Browser only: call it from `afterNextRender`. */
  restore(): void {
    this.submitted.set(readStored().map((recommendation) => toTestimonial(recommendation)));
  }

  /** Shows and saves the recommendation at once. Rejects when it could not be sent to Mustafa. */
  async add(recommendation: Recommendation): Promise<void> {
    this.submitted.update((current) => [toTestimonial(recommendation, true), ...current]);
    store([recommendation, ...readStored()]);

    const { name, role, relationship, rating, feedback } = recommendation;
    await this.formspree.send('recommendation', {
      _subject: `New Portfolio Recommendation from ${name} (${relationship})`,
      name,
      role,
      relationship,
      rating: `${rating} Stars`,
      recommendation: feedback,
    });
  }
}

function readStored(): Recommendation[] {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    return Array.isArray(stored) ? stored.filter(isRecommendation) : [];
  } catch {
    return []; // Storage is blocked or holds something unreadable.
  }
}

function store(recommendations: readonly Recommendation[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(recommendations));
  } catch {
    // Storage is blocked or full: the card still shows for this visit.
  }
}

function isRecommendation(value: unknown): value is Recommendation {
  if (typeof value !== 'object' || value === null) return false;
  const fields = value as Record<string, unknown>;
  return ['name', 'role', 'relationship', 'feedback'].every(
    (key) => typeof fields[key] === 'string',
  );
}
