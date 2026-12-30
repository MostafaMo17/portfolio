import { Component, computed, input, signal } from '@angular/core';
import { GalleryPreview } from '../project.model';

/** Screenshots of a project, one at a time, with a button for each. */
@Component({
  selector: 'app-project-gallery',
  template: `
    @let shot = current();
    <a
      [href]="shot.src"
      target="_blank"
      rel="noopener"
      [attr.aria-label]="'Open the full-size ' + shot.label + ' screenshot in a new tab'"
    >
      <!-- Tracked by address, so that a new picture is a new element and fades in. -->
      @for (picture of [shot]; track picture.src) {
        <img
          loading="lazy"
          [src]="picture.src"
          [alt]="picture.alt"
          [width]="picture.width"
          [height]="picture.height"
        />
      }
    </a>

    <div class="shots" role="group" [attr.aria-label]="gallery().title">
      @for (item of gallery().shots; track item.src) {
        <button
          type="button"
          class="shots__button"
          [class.is-active]="item === shot"
          [attr.aria-pressed]="item === shot"
          (click)="index.set($index)"
        >
          {{ item.label }}
        </button>
      }
    </div>
  `,
  styleUrl: './project-gallery.scss',
})
export class ProjectGallery {
  readonly gallery = input.required<GalleryPreview>();

  protected readonly index = signal(0);
  protected readonly current = computed(() => this.gallery().shots[this.index()]);
}
