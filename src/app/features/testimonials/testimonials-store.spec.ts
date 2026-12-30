import { TestBed } from '@angular/core/testing';
import { Formspree } from '@core/services/formspree';
import { Recommendation } from './testimonial.model';
import { FEATURED_TESTIMONIALS } from './testimonials.data';
import { STORAGE_KEY, TestimonialsStore } from './testimonials-store';

const RECOMMENDATION: Recommendation = {
  name: 'Sara Adel',
  role: 'Tech Lead',
  relationship: 'Tech Lead / Manager',
  rating: '4',
  feedback: 'Great to work with on every project.',
  date: '2026-12-30T00:00:00.000Z',
};

describe('TestimonialsStore', () => {
  const send = vi.fn();
  let store: TestimonialsStore;
  const names = () => store.testimonials().map((testimonial) => testimonial.name);

  beforeEach(() => {
    localStorage.clear();
    send.mockReset().mockResolvedValue(undefined);
    TestBed.configureTestingModule({ providers: [{ provide: Formspree, useValue: { send } }] });
    store = TestBed.inject(TestimonialsStore);
  });

  it('starts with the featured testimonials', () => {
    expect(store.testimonials()).toEqual(FEATURED_TESTIMONIALS);
  });

  it('puts a new recommendation first, saves it and sends it', async () => {
    await store.add(RECOMMENDATION);

    expect(store.testimonials()[0]).toMatchObject({ name: 'Sara Adel', isNew: true });
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!)).toEqual([RECOMMENDATION]);
    expect(send).toHaveBeenCalledWith(
      'recommendation',
      expect.objectContaining({ name: 'Sara Adel', rating: '4 Stars' }),
    );
  });

  it('still shows the card, but rejects, when sending fails', async () => {
    send.mockRejectedValue(new Error('offline'));

    await expect(store.add(RECOMMENDATION)).rejects.toThrow('offline');
    expect(names()[0]).toBe('Sara Adel');
  });

  it('restores saved recommendations, newest first', () => {
    const newer = { ...RECOMMENDATION, name: 'Newer' };
    localStorage.setItem(STORAGE_KEY, JSON.stringify([newer, RECOMMENDATION]));

    store.restore();

    expect(names().slice(0, 2)).toEqual(['Newer', 'Sara Adel']);
  });

  it.each(['not json', '{}', '[null, 3, {"name": "No feedback"}]'])(
    'ignores unusable storage: %s',
    (stored) => {
      localStorage.setItem(STORAGE_KEY, stored);
      store.restore();
      expect(store.testimonials()).toEqual(FEATURED_TESTIMONIALS);
    },
  );
});
