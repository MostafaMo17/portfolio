import { Component, effect, ElementRef, input, model, viewChild } from '@angular/core';

/**
 * Modal built on the native `<dialog>`, which brings the focus trap, Escape to close and
 * an inert page behind it. Usage: `<app-modal [(open)]="isOpen" labelledBy="title-id">`.
 */
@Component({
  selector: 'app-modal',
  template: `
    <dialog
      #dialog
      class="modal"
      [style.max-width.px]="width()"
      [attr.aria-labelledby]="labelledBy()"
      (close)="open.set(false)"
      (click)="closeOnBackdrop($event)"
    >
      <!-- Fills the dialog, so a click whose target is the dialog itself landed on the backdrop. -->
      <div class="modal__panel"><ng-content /></div>
    </dialog>
  `,
  styleUrl: './modal.scss',
})
export class Modal {
  readonly open = model(false);
  readonly labelledBy = input.required<string>();
  readonly width = input(640);

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {
    effect(() => {
      const dialog = this.dialog().nativeElement;
      if (this.open() && !dialog.open) dialog.showModal();
      if (!this.open() && dialog.open) dialog.close();
    });
  }

  protected closeOnBackdrop(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) this.open.set(false);
  }
}
