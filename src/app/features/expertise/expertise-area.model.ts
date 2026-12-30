import { IconName } from '@shared/ui/icon/icons';

export interface ExpertiseArea {
  readonly title: string;
  readonly description: string;
  readonly icon: IconName;
  /** Draws the icon in purple instead of blue. */
  readonly accent?: boolean;
  readonly points: readonly string[];
}
