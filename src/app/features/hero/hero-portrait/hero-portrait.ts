import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { PROFILE } from '@core/config/profile';
import { Tilt } from '@shared/directives/tilt';
import { ORBIT_TAGS } from '../hero.data';

/** The photo, with the main technologies circling it and the badges floating on its corners. */
@Component({
  selector: 'app-hero-portrait',
  imports: [NgOptimizedImage],
  hostDirectives: [Tilt],
  templateUrl: './hero-portrait.html',
  styleUrl: './hero-portrait.scss',
})
export class HeroPortrait {
  protected readonly profile = PROFILE;
  protected readonly orbit = ORBIT_TAGS.map((label, index) => ({
    label,
    angle: `${(index * 360) / ORBIT_TAGS.length}deg`,
  }));
}
