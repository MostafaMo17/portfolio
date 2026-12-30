import { Component, inject, model, output, signal } from '@angular/core';
import { form, FormField, maxLength, minLength, required, submit } from '@angular/forms/signals';
import { Toast } from '@core/services/toast';
import { Modal } from '@shared/ui/modal/modal';
import { StarRating } from '@shared/ui/star-rating/star-rating';
import { RELATIONSHIPS } from '../testimonial.model';
import { TestimonialsStore } from '../testimonials-store';

const EMPTY = {
  name: '',
  role: '',
  relationship: RELATIONSHIPS[0] as string,
  rating: 5,
  feedback: '',
};

@Component({
  selector: 'app-recommend-dialog',
  imports: [FormField, Modal, StarRating],
  templateUrl: './recommend-dialog.html',
  styleUrl: './recommend-dialog.scss',
})
export class RecommendDialog {
  private readonly store = inject(TestimonialsStore);
  private readonly toast = inject(Toast);

  readonly open = model(false);
  readonly added = output();

  protected readonly relationships = RELATIONSHIPS;
  protected readonly form = form(signal(EMPTY), (path) => {
    required(path.name);
    maxLength(path.name, 60);
    required(path.role);
    maxLength(path.role, 80);
    required(path.relationship);
    required(path.feedback);
    minLength(path.feedback, 20);
  });

  protected async send(event: Event): Promise<void> {
    event.preventDefault();
    await submit(this.form, {
      action: async () => {
        const { name, role, relationship, rating, feedback } = this.form().value();
        const sending = this.store.add({
          name: name.trim(),
          role: role.trim(),
          relationship,
          rating: String(rating),
          feedback: feedback.trim(),
          date: new Date().toISOString(),
        });
        this.open.set(false);
        this.added.emit();

        try {
          await sending;
          this.toast.show(`Thank you, ${name.trim()}! Your recommendation was sent to Mustafa ✨`);
        } catch {
          this.toast.show(
            'Your recommendation could not be sent. Please reach out to me on WhatsApp or email.',
            'error',
          );
        }
        this.form().reset(EMPTY);
      },
    });
  }
}
