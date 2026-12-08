import { describe, expect, it } from 'vitest';
import { loadDashboardAsync } from '../../src/index.js';

describe('async dashboard fallback', () => {
  it('returns a ready summary on success', async () => {
    const api = {
      loadCourse() {
        return Promise.resolve({ id: 'course-1', title: 'Server Workflows' });
      },
      loadLessons() {
        return Promise.resolve([{ id: 1 }, { id: 2 }]);
      },
    };

    await expect(loadDashboardAsync(api)).resolves.toEqual({
      courseTitle: 'Server Workflows',
      lessonCount: 2,
      status: 'ready',
    });
  });

  it('returns a stable fallback object when loading fails', async () => {
    const api = {
      loadCourse() {
        return Promise.reject(new Error('offline'));
      },
      loadLessons() {
        return Promise.resolve([]);
      },
    };

    await expect(loadDashboardAsync(api)).resolves.toEqual({
      courseTitle: '',
      lessonCount: 0,
      status: 'error',
    });
  });

  it('waits for the course and passes its id to the lessons step', async () => {
    const calls = [];
    const api = {
      loadCourse() {
        calls.push('course');
        return Promise.resolve({ id: 'empty-course', title: 'Coming soon' });
      },
      loadLessons(courseId) {
        calls.push('lessons:' + courseId);
        return Promise.resolve([]);
      },
    };

    await expect(loadDashboardAsync(api)).resolves.toEqual({
      courseTitle: 'Coming soon',
      lessonCount: 0,
      status: 'ready',
    });
    expect(calls).toEqual(['course', 'lessons:empty-course']);
  });

  it('returns the fallback when the lessons step fails', async () => {
    const calls = [];
    const api = {
      loadCourse() {
        calls.push('course');
        return Promise.resolve({ id: 'c-2', title: 'Half loaded' });
      },
      loadLessons(courseId) {
        calls.push('lessons:' + courseId);
        return Promise.reject(new Error('timeout'));
      },
    };

    await expect(loadDashboardAsync(api)).resolves.toEqual({
      courseTitle: '',
      lessonCount: 0,
      status: 'error',
    });
    expect(calls).toEqual(['course', 'lessons:c-2']);
  });
});
