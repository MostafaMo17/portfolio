import { Component, computed, input } from '@angular/core';
import { IconDefinition, IconName, ICONS } from './icons';

/** Decorative icon. Size it from the parent with `width` and `height`; it takes the text colour. */
@Component({
  selector: 'app-icon',
  host: { 'aria-hidden': 'true' },
  template: `
    <svg viewBox="0 0 24 24" fill="none">
      @if (icon().solid; as path) {
        <path [attr.d]="path" fill="currentColor" />
      }
      @if (icon().stroke; as path) {
        <path
          [attr.d]="path"
          stroke="currentColor"
          stroke-linecap="round"
          stroke-linejoin="round"
          [attr.stroke-width]="strokeWidth()"
        />
      }
    </svg>
  `,
  styles: `
    :host {
      display: inline-block;
      flex-shrink: 0;
      width: 1em;
      height: 1em;
    }

    svg {
      display: block;
      width: 100%;
      height: 100%;
    }
  `,
})
export class Icon {
  readonly name = input.required<IconName>();
  readonly strokeWidth = input(2);

  protected readonly icon = computed<IconDefinition>(() => ICONS[this.name()]);
}
