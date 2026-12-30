import { afterNextRender, Component, inject } from '@angular/core';
import { NAV_ITEMS } from '@core/config/navigation';
import { ScrollSpy } from '@core/services/scroll-spy';
import { Icon } from '@shared/ui/icon/icon';

@Component({
  selector: 'app-sidebar',
  imports: [Icon],
  template: `
    <nav class="sidebar glass" aria-label="Quick navigation">
      @for (item of items; track item.id) {
        <a
          class="sidebar__icon"
          [href]="'#' + item.id"
          [class.is-active]="scrollSpy.activeId() === item.id"
          [attr.aria-current]="scrollSpy.activeId() === item.id ? 'location' : null"
          [attr.data-tooltip]="item.label"
          [attr.aria-label]="item.label"
          (click)="scrollSpy.setActive(item.id)"
        >
          <app-icon [name]="item.icon" />
        </a>
      }
    </nav>
  `,
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  protected readonly items = NAV_ITEMS;
  protected readonly scrollSpy = inject(ScrollSpy);

  constructor() {
    afterNextRender(() => this.scrollSpy.observe(this.items.map((item) => item.id)));
  }
}
