import { Component, inject, signal } from '@angular/core';
import { email, form, FormField, required, submit } from '@angular/forms/signals';
import { Formspree } from '@core/services/formspree';
import { Toast } from '@core/services/toast';
import { Icon } from '@shared/ui/icon/icon';

const INQUIRY_TYPES = [
  { value: 'Full-Time Role', label: '💼 Full-Time Role' },
  { value: 'Freelance Project', label: '🚀 Freelance Project' },
  { value: 'Tech Consultation', label: '💡 Consultation' },
  { value: 'General Inquiry', label: '☕ Quick Chat' },
] as const;

const EMPTY = { name: '', email: '', message: '' };

@Component({
  selector: 'app-contact-form',
  imports: [FormField, Icon],
  host: { class: 'glass' },
  templateUrl: './contact-form.html',
  styleUrl: './contact-form.scss',
})
export class ContactForm {
  private readonly formspree = inject(Formspree);
  private readonly toast = inject(Toast);

  protected readonly inquiryTypes = INQUIRY_TYPES;
  protected readonly inquiryType = signal<string>(INQUIRY_TYPES[0].value);
  protected readonly form = form(signal(EMPTY), (path) => {
    required(path.name);
    required(path.email);
    email(path.email);
    required(path.message);
  });

  protected async send(event: Event): Promise<void> {
    event.preventDefault();
    await submit(this.form, {
      // The browser reports missing fields itself; this covers what only our rules reject.
      onInvalid: () => this.toast.show('Please check your details and try again.', 'error'),
      action: async () => {
        try {
          await this.formspree.send('contact', {
            inquiry_type: this.inquiryType(),
            ...this.form().value(),
          });
          this.form().reset(EMPTY);
          this.toast.show(
            'Thank you! Your message was sent successfully. I will get back to you soon.',
          );
        } catch {
          this.toast.show(
            'Something went wrong. Please reach out to me directly on WhatsApp or email.',
            'error',
          );
        }
      },
    });
  }
}
