export interface Point {
  x: number;
  y: number;
}

export interface Size {
  width: number;
  height: number;
}

/** Puts pins that would cover each other into one group, which stands where its first pin is. */
export function groupPins<T extends Point>(pins: T[], pinSize: Size): T[][] {
  const groups: T[][] = [];
  for (const pin of pins) {
    const coveringGroup = groups.find(([first]) => overlaps(first, pin, pinSize));
    if (coveringGroup) {
      coveringGroup.push(pin);
    } else {
      groups.push([pin]);
    }
  }
  return groups;
}

function overlaps(left: Point, right: Point, { width, height }: Size): boolean {
  return Math.abs(left.x - right.x) < width && Math.abs(left.y - right.y) < height;
}
