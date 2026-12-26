import { withBase } from '../lib/paths';
import type { PlateId } from '../lib/plates';

const SVG = 'http://www.w3.org/2000/svg';

/** The same drawing as in Plate.astro, for the parts of a page that a script fills. */
export function createPlate(id: PlateId): SVGElement {
  const drawing = document.createElementNS(SVG, 'use');
  drawing.setAttribute('href', withBase(`plates.svg#${id}`));

  const plate = document.createElementNS(SVG, 'svg');
  plate.setAttribute('class', `plate plate--${id}`);
  plate.setAttribute('viewBox', '0 0 100 100');
  plate.setAttribute('aria-hidden', 'true');
  plate.append(drawing);
  return plate;
}
