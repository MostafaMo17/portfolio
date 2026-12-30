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
  readonly icon: IconName;
  readonly iconTone: 'blue' | 'purple';
  readonly status: string;
  readonly statusTone: 'green' | 'gold' | 'blue' | 'purple';
}

/** Backed by a real document that visitors can open. */
export interface CertificateCredential extends CredentialDetails {
  readonly type: 'certificate';
  readonly recipient: string;
  readonly description: string;
  readonly tags: readonly string[];
  readonly certificate: Certificate;
}

/** A course or programme, described by what it covered. */
export interface TrainingCredential extends CredentialDetails {
  readonly type: 'training';
  readonly points: readonly string[];
}

export type Credential = CertificateCredential | TrainingCredential;
