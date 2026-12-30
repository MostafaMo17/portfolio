export interface Stat {
  readonly value: string;
  /** Shown on two lines. */
  readonly label: readonly [string, string];
}

export const STATS: readonly Stat[] = [
  { value: '5+', label: ['Web Projects', 'Built'] },
  { value: 'ECPC', label: ['Honorable Mention', 'August 2026'] },
  { value: 'Top 10', label: ['IEEE Hackathon', 'April 2026'] },
  { value: 'ITI', label: ['Full Stack .NET', 'Training'] },
];
