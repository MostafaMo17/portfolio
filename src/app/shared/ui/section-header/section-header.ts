import { Component, input } from '@angular/core';

@Component({
  selector: 'app-section-header',
  host: { '[class.is-centered]': "align() === 'center'" },
  template: `
    <span class="eyebrow">{{ eyebrow() }}</span>
    <h2 class="title">
      {{ heading() }}
      @if (highlight(); as text) {
        <span class="text-gradient">{{ text }}</span>
      }
    </h2>
    @if (description(); as text) {
      <p class="description">{{ text }}</p>
    }
  `,
  styleUrl: './section-header.scss',
})
export class SectionHeader {
  readonly eyebrow = input.required<string>();
  readonly heading = input.required<string>();
  /** Last words of the heading, drawn with the brand gradient. */
  readonly highlight = input<string>();
  readonly description = input<string>();
  readonly align = input<'center' | 'start'>('center');
}
