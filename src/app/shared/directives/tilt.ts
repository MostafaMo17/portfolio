import { computed, Directive, ElementRef, inject, signal } from '@angular/core';

const MAX_X_DEG = 5;
const MAX_Y_DEG = 6;

/**
 * Follows the mouse over the element and publishes the angle as `--tilt-x` and `--tilt-y`.
 * The styles decide what tilts, and whether it does at all.
 */
@Directive({
  selector: '[appTilt]',
  host: {
    '(pointermove)': 'follow($event)',
    '(pointerleave)': 'pointer.set(null)',
    '[style.--tilt-x]': 'tiltX()',
    '[style.--tilt-y]': 'tiltY()',
  },
})
export class Tilt {
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  /** Position inside the element, from -1 to 1 on both axes. */
  protected readonly pointer = signal<{ x: number; y: number } | null>(null);
  protected readonly tiltX = computed(() => degrees(this.pointer()?.y, -MAX_X_DEG));
  protected readonly tiltY = computed(() => degrees(this.pointer()?.x, MAX_Y_DEG));

  protected follow(event: PointerEvent): void {
    if (event.pointerType === 'touch') return;
    const box = this.element.getBoundingClientRect();
    this.pointer.set({
      x: ((event.clientX - box.left) / box.width) * 2 - 1,
      y: ((event.clientY - box.top) / box.height) * 2 - 1,
    });
  }
}

function degrees(position: number | undefined, max: number): string | null {
  return position === undefined ? null : `${(position * max).toFixed(2)}deg`;
}
