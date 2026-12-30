import { Component, input, model } from '@angular/core';
import { Icon } from '@shared/ui/icon/icon';
import { Modal } from '@shared/ui/modal/modal';
import { Certificate } from '../credential.model';

@Component({
  selector: 'app-certificate-preview',
  imports: [Icon, Modal],
  templateUrl: './certificate-preview.html',
  styleUrl: './certificate-preview.scss',
})
export class CertificatePreview {
  readonly certificate = input.required<Certificate | null>();
  readonly open = model(false);
}
