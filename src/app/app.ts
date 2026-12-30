import { afterNextRender, Component } from '@angular/core';
import { About } from './features/about/about';
import { Certifications } from './features/certifications/certifications';
import { Contact } from './features/contact/contact';
import { Experience } from './features/experience/experience';
import { Expertise } from './features/expertise/expertise';
import { Hero } from './features/hero/hero';
import { Projects } from './features/projects/projects';
import { Skills } from './features/skills/skills';
import { Testimonials } from './features/testimonials/testimonials';
import { BackToTop } from './layout/back-to-top/back-to-top';
import { Background } from './layout/background/background';
import { Footer } from './layout/footer/footer';
import { ScrollProgress } from './layout/scroll-progress/scroll-progress';
import { Sidebar } from './layout/sidebar/sidebar';
import { ToastOutlet } from './layout/toast-outlet/toast-outlet';

@Component({
  selector: 'app-root',
  imports: [
    About,
    BackToTop,
    Background,
    Certifications,
    Contact,
    Experience,
    Expertise,
    Footer,
    Hero,
    Projects,
    ScrollProgress,
    Sidebar,
    Skills,
    Testimonials,
    ToastOutlet,
  ],
  templateUrl: './app.html',
})
export class App {
  constructor() {
    // Fonts change the height of the sections when they arrive. A smooth scroll that is already on
    // its way to `/#contact` would then stop short, while an instant jump is kept in place by the
    // browser. So links into the page jump, and scrolling only becomes smooth afterwards.
    afterNextRender(async () => {
      await document.fonts.ready;
      document.documentElement.classList.add('smooth-scroll');
    });
  }
}
