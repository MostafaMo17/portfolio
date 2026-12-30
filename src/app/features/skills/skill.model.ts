import { IconName } from '@shared/ui/icon/icons';

export interface CoreSkill {
  readonly name: string;
  readonly icon: IconName;
  /** Border and glow on hover. */
  readonly color: string;
  readonly hoverText: string;
}

export interface Skill {
  readonly name: string;
  readonly detail: string;
  readonly icon: IconName;
  /** Brand colour of the logo. */
  readonly color: string;
  readonly level: string;
  readonly emphasis?: 'core' | 'award';
}

export interface SkillCategory {
  readonly title: string;
  readonly subtitle: string;
  readonly icon: IconName;
  readonly tone: 'blue' | 'purple' | 'cyan' | 'amber';
  readonly skills: readonly Skill[];
}

export interface Guarantee {
  readonly emoji: string;
  readonly title: string;
  readonly detail: string;
}
