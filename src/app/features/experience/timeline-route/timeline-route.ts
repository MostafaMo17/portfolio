import {
  afterNextRender,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  input,
  model,
  signal,
} from '@angular/core';
import { Route } from './route';

/** The dot aims for this height of the window. */
const READING_LINE = 0.62;
/** Higher is lazier: roughly how long the dot takes to catch up with the scroll position. */
const SMOOTHING_MS = 140;
const TAIL_PX = 130;
const WIDE_SWING_PX = 48;
const NARROW_SWING_PX = 20;
const WIDE_FROM_PX = 760;

/** Draws the line of the timeline and sends a dot along it as the visitor scrolls. */
@Component({
  selector: 'app-timeline-route',
  host: { 'aria-hidden': 'true' },
  templateUrl: './timeline-route.html',
  styleUrl: './timeline-route.scss',
})
export class TimelineRoute {
  /** The elements the line has to pass through, from top to bottom. */
  readonly stops = input.required<readonly ElementRef<HTMLElement>[]>();
  /** How many stops the dot has passed. */
  readonly reached = model.required<number>();

  protected readonly tailLength = TAIL_PX;
  protected readonly route = signal<Route | null>(null);
  protected readonly height = signal(0);
  protected readonly head = computed(() => this.route()?.pointAt(this.height()) ?? { x: 0, y: 0 });
  /** Visitors who prefer reduced motion get the finished line, without the dot. */
  protected readonly still = signal(false);

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private frame = 0;
  private lastFrameAt = 0;

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      this.still.set(matchMedia('(prefers-reduced-motion: reduce)').matches);
      const follow = () => this.follow();
      const size = new ResizeObserver(() => this.measure());
      size.observe(this.host);
      window.addEventListener('scroll', follow, { passive: true });
      window.addEventListener('resize', follow);
      destroyRef.onDestroy(() => {
        size.disconnect();
        window.removeEventListener('scroll', follow);
        window.removeEventListener('resize', follow);
        cancelAnimationFrame(this.frame);
      });
    });
  }

  private measure(): void {
    const area = this.host.getBoundingClientRect();
    const points = this.stops().map(({ nativeElement }) => {
      const box = nativeElement.getBoundingClientRect();
      return {
        x: Math.round(box.left + box.width / 2 - area.left),
        y: Math.round(box.top + box.height / 2 - area.top),
      };
    });
    const swing = area.width >= WIDE_FROM_PX ? WIDE_SWING_PX : NARROW_SWING_PX;
    this.route.set(new Route(points, swing));
    this.follow();
  }

  private follow(): void {
    const route = this.route();
    if (!route || this.frame) return;
    if (this.still()) {
      this.moveTo(route, route.end);
      return;
    }
    this.lastFrameAt = performance.now();
    this.frame = requestAnimationFrame((now) => this.step(now));
  }

  private step(now: number): void {
    this.frame = 0;
    const route = this.route();
    if (!route) return;

    const line = window.innerHeight * READING_LINE - this.host.getBoundingClientRect().top;
    // One pixel above the first stop, so that it only counts as passed once the line gets there.
    const target = Math.min(Math.max(line, route.start - 1), route.end);
    const gap = target - this.height();
    if (Math.abs(gap) < 0.5) {
      this.moveTo(route, target);
      return;
    }

    const elapsed = Math.min(Math.max(now - this.lastFrameAt, 0), 50);
    this.moveTo(route, this.height() + gap * (1 - Math.exp(-elapsed / SMOOTHING_MS)));
    this.lastFrameAt = now;
    this.frame = requestAnimationFrame((next) => this.step(next));
  }

  private moveTo(route: Route, height: number): void {
    this.height.set(height);
    this.reached.set(route.stopsPassed(height));
  }
}
