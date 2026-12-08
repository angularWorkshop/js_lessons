'use strict';

export function normalizeDisplayName(rawName) {
  // TODO: remove outer spaces; return 'Guest' if nothing is left,
  // otherwise make the first letter uppercase and the rest lowercase
  return rawName;
}

export function buildDisplayNameState(rawName) {
  const normalizedName = normalizeDisplayName(rawName);

  return {
    rawName,
    normalizedName,
    greeting: '', // TODO: greeting with the final name, for example Hello, Anna!
    nameLength: 0, // TODO: number of characters in the final name
  };
}
