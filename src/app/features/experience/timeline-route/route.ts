export interface Point {
  readonly x: number;
  readonly y: number;
}

/**
 * A line through every stop, from top to bottom, that swings out to alternating sides between them.
 *
 * Each segment is a cubic Bézier curve whose control points sit at one and two thirds of its height.
 * That makes `y` advance evenly along the segment, so the matching `x` follows directly from it and
 * the curve never has to be measured in the browser.
 */
export class Route {
  readonly path: string;

  constructor(
    private readonly stops: readonly Point[],
    private readonly swing: number,
  ) {
    this.path = stops
      .map((stop, index) => {
        if (index === 0) return `M${stop.x} ${stop.y}`;
        const from = stops[index - 1];
        const third = (stop.y - from.y) / 3;
        const side = this.sideOf(index);
        return `C${from.x + side} ${from.y + third} ${stop.x + side} ${stop.y - third} ${stop.x} ${stop.y}`;
      })
      .join('');
  }

  get start(): number {
    return this.stops[0]?.y ?? 0;
  }

  get end(): number {
    return this.stops.at(-1)?.y ?? 0;
  }

  /** The point of the line at this height. Heights beyond either end give the first or last stop. */
  pointAt(y: number): Point {
    const next = this.stops.findIndex((stop) => stop.y > y);
    if (next === 0) return this.stops[0];
    if (next === -1) return this.stops.at(-1) ?? { x: 0, y };

    const from = this.stops[next - 1];
    const to = this.stops[next];
    const t = (y - from.y) / (to.y - from.y);
    const straight = from.x * (1 - t) ** 2 * (1 + 2 * t) + to.x * t ** 2 * (3 - 2 * t);
    return { x: straight + this.sideOf(next) * 3 * t * (1 - t), y };
  }

  /** How many stops lie at this height or above it. */
  stopsPassed(y: number): number {
    return this.stops.filter((stop) => stop.y <= y).length;
  }

  private sideOf(segment: number): number {
    return segment % 2 ? this.swing : -this.swing;
  }
}
