import { describe, expect, it } from 'vitest';
import { createLazyRange } from '../../src/index.js';

describe('lazy range generator', () => {
  it('yields ascending values inclusively', () => {
    expect([...createLazyRange(1, 5, 2)]).toEqual([1, 3, 5]);
  });

  it('yields descending values inclusively', () => {
    expect([...createLazyRange(5, 1, 2)]).toEqual([5, 3, 1]);
  });

  it('throws for zero step', () => {
    expect(() => [...createLazyRange(1, 3, 0)]).toThrow('Step must not be zero');
  });

  it('uses step 1 by default, returns one value for equal bounds and ignores the step sign', () => {
    expect([...createLazyRange(3, 6)]).toEqual([3, 4, 5, 6]);
    expect([...createLazyRange(4, 4)]).toEqual([4]);
    expect([...createLazyRange(1, 6, -2)]).toEqual([1, 3, 5]);
    expect([...createLazyRange(10, 0, -5)]).toEqual([10, 5, 0]);
  });

  it('computes values only on demand', () => {
    const huge = createLazyRange(1, 1e12);
    expect(huge.next().value).toBe(1);
    expect(huge.next().value).toBe(2);

    const broken = createLazyRange(1, 3, 0);
    expect(() => broken.next()).toThrow('Step must not be zero');
  });
});
