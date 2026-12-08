'use strict';

export function formatDisplayName(name) {
  const trimmed = name.trim();
  return trimmed.slice(0, 1).toUpperCase() + trimmed.slice(1).toLowerCase();
}
