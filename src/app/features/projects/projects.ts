import { Component } from '@angular/core';
import { Reveal } from '@shared/directives/reveal';
import { SectionHeader } from '@shared/ui/section-header/section-header';
import { ProjectCard } from './project-card/project-card';
import { PROJECTS } from './projects.data';

@Component({
  selector: 'app-projects',
  imports: [ProjectCard, Reveal, SectionHeader],
  template: `
    <section id="projects" class="section">
      <div class="section__inner">
        <app-section-header
          appReveal
          eyebrow="My Work"
          heading="Featured Projects"
          description="Team, university and freelance work. Previews marked as live are the actual sites, running right here."
        />

        <div class="projects__grid">
          @for (project of projects; track project.title) {
            <app-project-card
              [project]="project"
              [appReveal]="$index % 2"
              [revealFrom]="$even ? 'left' : 'right'"
            />
          }
        </div>
      </div>
    </section>
  `,
  styleUrl: './projects.scss',
})
export class Projects {
  protected readonly projects = PROJECTS;
}
