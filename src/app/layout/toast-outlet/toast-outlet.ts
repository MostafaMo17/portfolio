import { Component, inject, linkedSignal } from '@angular/core';
import { Toast, ToastMessage } from '@core/services/toast';

/** Shows the messages sent through the `Toast` service. */
@Component({
  selector: 'app-toast-outlet',
  template: `
    <div
      role="status"
      [class]="'toast is-' + (last()?.type ?? 'success')"
      [class.show]="toast.message()"
    >
      {{ last()?.text }}
    </div>
  `,
  styleUrl: './toast-outlet.scss',
})
export class ToastOutlet {
  protected readonly toast = inject(Toast);

  /** Keeps the dismissed message on screen while it fades out. */
  protected readonly last = linkedSignal<ToastMessage | null, ToastMessage | null>({
    source: this.toast.message,
    computation: (message, previous) => message ?? previous?.value ?? null,
  });
}
