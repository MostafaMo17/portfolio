import { Component } from '@angular/core';
import { Reveal } from '@shared/directives/reveal';
import { Icon } from '@shared/ui/icon/icon';
import { SectionHeader } from '@shared/ui/section-header/section-header';
import { EXPERTISE_AREAS } from './expertise.data';

@Component({
  selector: 'app-expertise',
  imports: [Icon, Reveal, SectionHeader],
  templateUrl: './expertise.html',
  styleUrl: './expertise.scss',
})
export class Expertise {
  protected readonly areas = EXPERTISE_AREAS;
}
