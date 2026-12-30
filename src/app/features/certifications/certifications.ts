import { Component, signal } from '@angular/core';
import { Reveal } from '@shared/directives/reveal';
import { SectionHeader } from '@shared/ui/section-header/section-header';
import { CertificatePreview } from './certificate-preview/certificate-preview';
import { CredentialCard } from './credential-card/credential-card';
import { Certificate } from './credential.model';
import { CREDENTIALS } from './credentials.data';

@Component({
  selector: 'app-certifications',
  imports: [CertificatePreview, CredentialCard, Reveal, SectionHeader],
  template: `
    <section id="certifications" class="section">
      <div class="section__inner">
        <app-section-header
          appReveal
          eyebrow="Verified Credentials & Tracks"
          heading="Certifications & Honors"
          description="Official contest honors, certified ministry initiatives, and production software architecture specializations."
        />

        <div class="certs__grid">
          @for (credential of credentials; track credential.title) {
            <app-credential-card
              [credential]="credential"
              [appReveal]="$index % 2"
              [revealFrom]="$even ? 'left' : 'right'"
              (preview)="openPreview($event)"
            />
          }
        </div>
      </div>

      <app-certificate-preview [certificate]="previewed()" [(open)]="previewOpen" />
    </section>
  `,
  styleUrl: './certifications.scss',
})
export class Certifications {
  protected readonly credentials = CREDENTIALS;
  protected readonly previewed = signal<Certificate | null>(null);
  protected readonly previewOpen = signal(false);

  protected openPreview(certificate: Certificate): void {
    this.previewed.set(certificate);
    this.previewOpen.set(true);
  }
}
