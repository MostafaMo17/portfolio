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
  readonly icon: IconName;
  /** Brand colour of the logo. */
  readonly color: string;
  readonly note?: string;
}

export interface SkillCategory {
  readonly title: string;
  readonly subtitle: string;
  readonly icon: IconName;
  readonly tone: 'blue' | 'purple' | 'cyan' | 'amber';
  readonly skills: readonly Skill[];
}

export interface Fact {
  readonly emoji: string;
  readonly title: string;
  readonly detail: string;
}
