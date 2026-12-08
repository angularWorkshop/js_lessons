import { describe, expect, it } from 'vitest';
import { loadLessonsWithFallback } from '../../src/index.js';

describe('fetch fallback states', () => {
  it('returns success when lessons are loaded', async () => {
    const fetchImpl = () =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ items: [{ title: 'Async UI' }] }),
      });

    await expect(loadLessonsWithFallback(fetchImpl)).resolves.toEqual({
      status: 'success',
      lessonTitles: ['Async UI'],
      message: 'Loaded lessons',
    });
  });

  it('returns empty when the response is ok but has no items', async () => {
    const fetchImpl = () =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ items: [] }),
      });

    await expect(loadLessonsWithFallback(fetchImpl)).resolves.toEqual({
      status: 'empty',
      lessonTitles: [],
      message: 'No lessons yet',
    });
  });

  it('returns error when the request fails', async () => {
    const fetchImpl = () => Promise.reject(new Error('offline'));

    await expect(loadLessonsWithFallback(fetchImpl)).resolves.toEqual({
      status: 'error',
      lessonTitles: [],
      message: 'Could not load lessons',
    });
  });

  it('requests /api/lessons and keeps the order of titles', async () => {
    const calls = [];
    const fetchImpl = url => {
      calls.push(url);
      return Promise.resolve({
        ok: true,
        json: () =>
          Promise.resolve({ items: [{ title: 'Loading' }, { title: 'Empty' }, { title: 'Error' }] }),
      });
    };

    await expect(loadLessonsWithFallback(fetchImpl)).resolves.toEqual({
      status: 'success',
      lessonTitles: ['Loading', 'Empty', 'Error'],
      message: 'Loaded lessons',
    });
    expect(calls).toEqual(['/api/lessons']);
  });

  it('returns error without reading the body when the response is not ok', async () => {
    let jsonCalled = false;
    const fetchImpl = () =>
      Promise.resolve({
        ok: false,
        status: 503,
        json: () => {
          jsonCalled = true;
          return Promise.resolve({ items: [{ title: 'Stale' }] });
        },
      });

    await expect(loadLessonsWithFallback(fetchImpl)).resolves.toEqual({
      status: 'error',
      lessonTitles: [],
      message: 'Could not load lessons',
    });
    expect(jsonCalled).toBe(false);
  });
});
