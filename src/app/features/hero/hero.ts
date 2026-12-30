import { Component } from '@angular/core';
import { PROFILE, SOCIAL_LINKS } from '@core/config/profile';
import { Icon } from '@shared/ui/icon/icon';
import { LetterDrop } from '@shared/ui/letter-drop/letter-drop';
import { Ticker } from '@shared/ui/ticker/ticker';
import { TICKER_ITEMS } from './hero.data';
import { HeroPortrait } from './hero-portrait/hero-portrait';

@Component({
  selector: 'app-hero',
  imports: [HeroPortrait, Icon, LetterDrop, Ticker],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  protected readonly greeting = "Hi, I'm";
  protected readonly profile = PROFILE;
  protected readonly socialLinks = SOCIAL_LINKS;
  protected readonly tickerItems = TICKER_ITEMS;
}
