import { IconName } from '@shared/ui/icon/icons';

export interface Certificate {
  readonly title: string;
  readonly image: string;
  readonly alt: string;
  readonly pdf: string;
}

interface CredentialDetails {
  readonly title: string;
  readonly issuer: string;
  readonly recipient: string;
  readonly description: string;
  readonly icon: IconName;
  readonly iconTone: 'blue' | 'purple' | 'red';
  readonly status: string;
  readonly statusTone: 'green' | 'gold' | 'blue' | 'purple';
  readonly tags: readonly string[];
}

/** Backed by a real document that visitors can open. */
export interface CertificateCredential extends CredentialDetails {
  readonly type: 'certificate';
  readonly certificate: Certificate;
}

/** A specialization, described by its strengths and a link to the matching section. */
export interface TrackCredential extends CredentialDetails {
  readonly type: 'track';
  readonly theme: 'angular' | 'dotnet';
  readonly strengths: readonly { readonly label: string; readonly text: string }[];
  readonly link: { readonly label: string; readonly sectionId: string };
}

export type Credential = CertificateCredential | TrackCredential;
