import { Route } from './route';

const STOPS = [
  { x: 60, y: 30 },
  { x: 60, y: 330 },
  { x: 60, y: 480 },
];

describe('Route', () => {
  const route = new Route(STOPS, 40);

  it('draws one curve per pair of stops, swinging to alternating sides', () => {
    expect(route.path).toBe('M60 30C100 130 100 230 60 330C20 380 20 430 60 480');
  });

  it('passes through every stop', () => {
    for (const stop of STOPS) expect(route.pointAt(stop.y)).toEqual(stop);
  });

  it('is furthest out halfway between two stops', () => {
    expect(route.pointAt(180)).toEqual({ x: 90, y: 180 });
    expect(route.pointAt(405)).toEqual({ x: 30, y: 405 });
  });

  it('follows the drawn curve between stops that are not above each other', () => {
    const slanted = new Route(
      [
        { x: 0, y: 0 },
        { x: 90, y: 300 },
      ],
      30,
    );
    // The Bézier formula at t = 1/3 with control points (30, 100) and (120, 200).
    const expected = 3 * (2 / 3) ** 2 * (1 / 3) * 30 + 3 * (2 / 3) * (1 / 3) ** 2 * 120 + 90 / 27;
    expect(slanted.pointAt(100).x).toBeCloseTo(expected);
  });

  it('stays on the first and last stop beyond the ends', () => {
    expect(route.pointAt(-50)).toEqual(STOPS[0]);
    expect(route.pointAt(9000)).toEqual(STOPS[2]);
  });

  it('counts the stops that have been passed', () => {
    expect(route.stopsPassed(29)).toBe(0);
    expect(route.stopsPassed(30)).toBe(1);
    expect(route.stopsPassed(479)).toBe(2);
    expect(route.stopsPassed(480)).toBe(3);
  });
});
