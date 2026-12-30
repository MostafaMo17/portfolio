import { Service, signal } from '@angular/core';

export type ToastType = 'success' | 'error';

export interface ToastMessage {
  readonly text: string;
  readonly type: ToastType;
}

const VISIBLE_MS = 4500;

@Service()
export class Toast {
  private readonly current = signal<ToastMessage | null>(null);
  private timer?: ReturnType<typeof setTimeout>;

  readonly message = this.current.asReadonly();

  show(text: string, type: ToastType = 'success'): void {
    clearTimeout(this.timer);
    this.current.set({ text, type });
    this.timer = setTimeout(() => this.current.set(null), VISIBLE_MS);
  }
}
