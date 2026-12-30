import { Component } from '@angular/core';
import { Reveal } from '@shared/directives/reveal';
import { Icon } from '@shared/ui/icon/icon';
import { SectionHeader } from '@shared/ui/section-header/section-header';
import { CORE_SKILLS, GUARANTEES, SKILL_CATEGORIES } from './skills.data';

@Component({
  selector: 'app-skills',
  imports: [Icon, Reveal, SectionHeader],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills {
  protected readonly coreSkills = CORE_SKILLS;
  protected readonly categories = SKILL_CATEGORIES;
  protected readonly guarantees = GUARANTEES;
}
