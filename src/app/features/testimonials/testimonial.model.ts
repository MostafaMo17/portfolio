/** What a card shows. */
export interface Testimonial {
  readonly name: string;
  readonly initials: string;
  readonly avatarTone: 'blue' | 'purple' | 'cyan' | 'emerald';
  readonly role: string;
  readonly quote: string;
  /** From 1 to 5. */
  readonly rating: number;
  readonly tag: string;
  readonly tagTone: 'blue' | 'purple' | 'cyan' | 'green';
  /** Added during this visit. */
  readonly isNew?: boolean;
}

/** What a visitor submits. This is also the shape kept in localStorage. */
export interface Recommendation {
  readonly name: string;
  readonly role: string;
  readonly relationship: string;
  readonly rating: string;
  readonly feedback: string;
  readonly date: string;
}

export const RELATIONSHIPS = [
  'Colleague / Teammate',
  'Client / Business Partner',
  'Tech Lead / Manager',
  'Hackathon Partner',
  'Peer Developer',
] as const;
