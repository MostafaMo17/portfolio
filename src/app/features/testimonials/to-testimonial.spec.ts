import { Recommendation } from './testimonial.model';
import { toTestimonial } from './to-testimonial';

function recommendation(changes: Partial<Recommendation> = {}): Recommendation {
  return {
    name: 'Sara Adel',
    role: 'Tech Lead',
    relationship: 'Peer Developer',
    rating: '4',
    feedback: 'Great to work with on every project.',
    date: '2026-12-30T00:00:00.000Z',
    ...changes,
  };
}

describe('toTestimonial', () => {
  it.each([
    ['Sara Adel', 'SA'],
    ['  sara   adel mostafa ', 'SA'],
    ['Sara', 'S'],
    ['', 'CP'],
  ])('takes the initials of "%s"', (name, initials) => {
    expect(toTestimonial(recommendation({ name })).initials).toBe(initials);
  });

  it.each([
    ['4', 4],
    ['9', 5],
    ['-2', 1],
    ['not a number', 5],
  ])('keeps a rating of "%s" between 1 and 5', (rating, expected) => {
    expect(toTestimonial(recommendation({ rating })).rating).toBe(expected);
  });

  it.each([
    ['Client / Business Partner', 'green'],
    ['Hackathon Partner', 'blue'],
    ['Tech Lead / Manager', 'purple'],
    ['Colleague / Teammate', 'cyan'],
  ])('colours the "%s" tag', (relationship, tone) => {
    expect(toTestimonial(recommendation({ relationship })).tagTone).toBe(tone);
  });
});
