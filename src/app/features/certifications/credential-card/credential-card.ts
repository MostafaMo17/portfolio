import { Component, input, output } from '@angular/core';
import { Icon } from '@shared/ui/icon/icon';
import { TagList } from '@shared/ui/tag-list/tag-list';
import { Certificate, Credential } from '../credential.model';

@Component({
  selector: 'app-credential-card',
  imports: [Icon, TagList],
  host: { class: 'glass' },
  templateUrl: './credential-card.html',
  styleUrl: './credential-card.scss',
})
export class CredentialCard {
  readonly credential = input.required<Credential>();
  readonly preview = output<Certificate>();
}
