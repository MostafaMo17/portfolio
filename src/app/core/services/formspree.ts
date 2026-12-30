import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { firstValueFrom } from 'rxjs';

/** Formspree form ids. They are public by design: the browser posts straight to them. */
export const FORMSPREE_FORMS = {
  contact: 'xgojqrgl',
  recommendation: 'xovkpwza',
} as const;

@Service()
export class Formspree {
  private readonly http = inject(HttpClient);

  /** Rejects when the message could not be delivered. */
  async send(form: keyof typeof FORMSPREE_FORMS, fields: Record<string, string>): Promise<void> {
    // FormData keeps this a simple request, so the browser skips the CORS preflight.
    const body = new FormData();
    for (const [name, value] of Object.entries(fields)) body.append(name, value);

    await firstValueFrom(
      this.http.post(`https://formspree.io/f/${FORMSPREE_FORMS[form]}`, body, {
        headers: { Accept: 'application/json' },
      }),
    );
  }
}
