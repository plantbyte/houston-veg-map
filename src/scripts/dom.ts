/** Finds an element that must exist, and fails loudly when the markup and the script disagree. */
export function findElement<T extends Element>(
  selector: string,
  type: new () => T,
  parent: ParentNode = document,
): T {
  const element = parent.querySelector(selector);
  if (!(element instanceof type)) {
    throw new Error(`Expected a ${type.name} at "${selector}".`);
  }
  return element;
}
