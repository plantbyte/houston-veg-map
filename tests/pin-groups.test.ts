import { describe, expect, it } from 'vitest';
import { groupPins } from '../src/lib/pin-groups';

const pinSize = { width: 80, height: 30 };

describe('groupPins', () => {
  it('groups pins that would cover each other', () => {
    const pins = [
      { x: 0, y: 0 },
      { x: 70, y: 20 },
      { x: 200, y: 0 },
    ];
    expect(groupPins(pins, pinSize)).toEqual([[pins[0], pins[1]], [pins[2]]]);
  });

  it.each([
    ['next to', { x: 80, y: 0 }],
    ['below', { x: 0, y: 30 }],
  ])('keeps a pin apart that is %s another one', (_, neighbor) => {
    expect(groupPins([{ x: 0, y: 0 }, neighbor], pinSize)).toHaveLength(2);
  });
});
