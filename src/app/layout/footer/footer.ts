import { Component } from '@angular/core';
import { NAV_ITEMS } from '@core/config/navigation';
import { PROFILE } from '@core/config/profile';

const FOOTER_SECTIONS = ['hero', 'projects', 'skills', 'contact'];

@Component({
  selector: 'app-footer',
  template: `
    <footer class="footer">
      <div class="footer__inner">
        <p class="footer__text">
          Designed &amp; Built with clean code by <strong>{{ profile.fullName }}</strong> &copy;
          2026. All rights reserved.
        </p>
        <div class="footer__links">
          @for (item of links; track item.id) {
            <a [href]="'#' + item.id">{{ item.label }}</a>
          }
        </div>
      </div>
    </footer>
  `,
  styleUrl: './footer.scss',
})
export class Footer {
  protected readonly profile = PROFILE;
  protected readonly links = NAV_ITEMS.filter((item) => FOOTER_SECTIONS.includes(item.id));
}
