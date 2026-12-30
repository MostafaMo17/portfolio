import { Component } from '@angular/core';

@Component({
  selector: 'app-background',
  host: { 'aria-hidden': 'true' },
  template: `
    <div class="bg-layer">
      <div class="beam beam--blue"></div>
      <div class="beam beam--purple"></div>
      <div class="beam beam--blue-2"></div>
      @for (particle of particles; track $index) {
        <div
          class="particle"
          [style.top.%]="particle.top"
          [style.left.%]="particle.left"
          [style.animation-delay.s]="particle.delay"
        ></div>
      }
    </div>
  `,
  styleUrl: './background.scss',
})
export class Background {
  protected readonly particles = [
    { top: 15, left: 20, delay: 0 },
    { top: 35, left: 70, delay: 1 },
    { top: 60, left: 40, delay: 2 },
    { top: 75, left: 80, delay: 3 },
    { top: 25, left: 55, delay: 1.5 },
  ];
}
