import { Component, ElementRef, signal, viewChildren } from '@angular/core';
import { Reveal } from '@shared/directives/reveal';
import { SectionHeader } from '@shared/ui/section-header/section-header';
import { TagList } from '@shared/ui/tag-list/tag-list';
import { MILESTONES } from './experience.data';
import { TimelineRoute } from './timeline-route/timeline-route';

@Component({
  selector: 'app-experience',
  imports: [Reveal, SectionHeader, TagList, TimelineRoute],
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
})
export class Experience {
  protected readonly milestones = MILESTONES;
  protected readonly stops = viewChildren<ElementRef<HTMLElement>>('stop');
  /** All of them until the route takes over, so the prerendered page shows a finished timeline. */
  protected readonly reached = signal(MILESTONES.length);
}
