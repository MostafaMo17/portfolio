import { Component } from '@angular/core';
import { PROFILE, whatsappLink } from '@core/config/profile';
import { Reveal } from '@shared/directives/reveal';
import { Icon } from '@shared/ui/icon/icon';
import { SectionHeader } from '@shared/ui/section-header/section-header';
import { ContactForm } from './contact-form/contact-form';

@Component({
  selector: 'app-contact',
  imports: [ContactForm, Icon, Reveal, SectionHeader],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  protected readonly profile = PROFILE;
  protected readonly whatsappUrl = whatsappLink(
    'Hi Mustafa, I saw your portfolio and would like to connect!',
  );
}
