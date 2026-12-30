export interface Stat {
  readonly value: string;
  /** Shown on two lines. */
  readonly label: readonly [string, string];
}

export const HIGHLIGHTS: readonly string[] = [
  '5+ Projects',
  'Full-Stack Development',
  '1 ICPC Achievement',
  'ITI & DEPI Trained',
  'Always Building & Learning',
];

export const STATS: readonly Stat[] = [
  { value: '5+', label: ['Frontend & Full-Stack', 'Projects'] },
  { value: 'ICPC', label: ['ECPC 2026', 'Honorable Mention'] },
  { value: 'MCIT', label: ['Microsoft AI', 'Certified'] },
  { value: 'ITI', label: ['Full Stack .NET', 'Training'] },
];
