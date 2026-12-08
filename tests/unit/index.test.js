import { describe, expect, it } from 'vitest';
import { createIdGenerator } from '../../src/index.js';

describe('id generator', () => {
  it('starts from the default value', () => {
    const generator = createIdGenerator('lesson');

    expect(generator.next().value).toBe('lesson-1');
    expect(generator.next().value).toBe('lesson-2');
  });

  it('respects a custom start value', () => {
    const generator = createIdGenerator('topic', 10);

    expect(generator.next().value).toBe('topic-10');
    expect(generator.next().value).toBe('topic-11');
  });

  it('keeps the counter between calls', () => {
    const generator = createIdGenerator('id', 3);
    generator.next();
    generator.next();

    expect(generator.next().value).toBe('id-5');
  });

  it('never finishes and keeps separate counters in separate generators', () => {
    const users = createIdGenerator('user', 0);
    const orders = createIdGenerator('order');

    expect(users.next()).toEqual({ value: 'user-0', done: false });
    expect(orders.next().value).toBe('order-1');
    expect(users.next()).toEqual({ value: 'user-1', done: false });

    for (let i = 0; i < 100; i += 1) users.next();
    expect(users.next().value).toBe('user-102');
  });
});
