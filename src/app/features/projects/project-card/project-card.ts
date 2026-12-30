import { Component, computed, inject, input } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { Icon } from '@shared/ui/icon/icon';
import { TagList } from '@shared/ui/tag-list/tag-list';
import { ProjectGallery } from '../project-gallery/project-gallery';
import { Project } from '../project.model';

@Component({
  selector: 'app-project-card',
  imports: [Icon, ProjectGallery, TagList],
  host: { class: 'glass' },
  templateUrl: './project-card.html',
  styleUrl: './project-card.scss',
})
export class ProjectCard {
  private readonly sanitizer = inject(DomSanitizer);

  readonly project = input.required<Project>();

  /** Safe to trust: the address comes from projects.data.ts, never from a visitor. */
  protected readonly embedUrl = computed(() => {
    const { preview, liveUrl } = this.project();
    return preview.type === 'live' && liveUrl
      ? this.sanitizer.bypassSecurityTrustResourceUrl(liveUrl)
      : null;
  });
}
