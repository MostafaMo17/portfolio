export interface Milestone {
  readonly title: string;
  readonly organization?: string;
  readonly period: string;
  readonly summary?: string;
  readonly badge: string;
  /** Draws the badge in purple instead of blue. */
  readonly accent?: boolean;
  /** Keeps the stop on the timeline pulsing. */
  readonly ongoing?: boolean;
  readonly tags?: readonly string[];
}
