import { describe, expect, it } from 'vitest';
import {
  buildArrayEdgesState,
  getFirstItem,
  getLastItem,
} from '../../src/index.js';

describe('first and last array items', () => {
  it('reads the first item by index 0', () => {
    expect(getFirstItem(['apple', 'banana'])).toBe('apple');
  });

  it('reads the last item with length - 1', () => {
    expect(getLastItem(['apple', 'banana'])).toBe('banana');
  });

  it('returns nulls for an empty array', () => {
    expect(getFirstItem([])).toBeNull();
    expect(getLastItem([])).toBeNull();
  });

  it('builds a predictable empty-state object', () => {
    expect(buildArrayEdgesState([])).toEqual({
      count: 0,
      firstItem: null,
      lastItem: null,
      isEmpty: true,
    });
  });

  it('builds the state for a non-empty array', () => {
    expect(buildArrayEdgesState(['red', 'green', 'blue'])).toEqual({
      count: 3,
      firstItem: 'red',
      lastItem: 'blue',
      isEmpty: false,
    });
  });

  it('returns the same item as first and last for one element', () => {
    expect(getFirstItem(['kiwi'])).toBe('kiwi');
    expect(getLastItem(['kiwi'])).toBe('kiwi');
  });

  it('keeps falsy items such as 0 and an empty string', () => {
    expect(getFirstItem([0, 7])).toBe(0);
    expect(getLastItem(['x', ''])).toBe('');
  });
});
