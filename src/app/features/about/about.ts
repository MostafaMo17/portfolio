import { Component } from '@angular/core';
import { PROFILE } from '@core/config/profile';
import { Reveal } from '@shared/directives/reveal';
import { SectionHeader } from '@shared/ui/section-header/section-header';
import { STATS } from './about.data';

@Component({
  selector: 'app-about',
  imports: [Reveal, SectionHeader],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  protected readonly profile = PROFILE;
  protected readonly stats = STATS;
}
