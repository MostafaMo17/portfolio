import { Component, input } from '@angular/core';

@Component({
  selector: 'app-tag-list',
  template: `
    @for (tag of tags(); track tag) {
      <span class="tag">{{ tag }}</span>
    }
  `,
  styleUrl: './tag-list.scss',
})
export class TagList {
  readonly tags = input.required<readonly string[]>();
}
