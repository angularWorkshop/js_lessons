import { describe, expect, it } from 'vitest';
import { loadDashboardWithPromise } from '../../src/index.js';

describe('promise dashboard chain', () => {
  it('loads a course and then loads lessons by course id', async () => {
    const calls = [];
    const api = {
      loadCourse() {
        calls.push('course');
        return Promise.resolve({ id: 'async-js', title: 'Async JavaScript' });
      },
      loadLessons(courseId) {
        calls.push(`lessons:${courseId}`);
        return Promise.resolve([{ id: 1 }, { id: 2 }, { id: 3 }]);
      },
    };

    const result = await loadDashboardWithPromise(api);

    expect(calls).toEqual(['course', 'lessons:async-js']);
    expect(result).toEqual({
      courseTitle: 'Async JavaScript',
      lessonCount: 3,
      status: 'ready',
    });
  });

  it('uses the course id from the previous step', async () => {
    const api = {
      loadCourse() {
        return Promise.resolve({ id: 'promises', title: 'Promises' });
      },
      loadLessons(courseId) {
        return Promise.resolve([{ id: courseId }]);
      },
    };

    const result = await loadDashboardWithPromise(api);

    expect(result.lessonCount).toBe(1);
    expect(result.courseTitle).toBe('Promises');
  });

  it('reports zero lessons for an empty course', async () => {
    const api = {
      loadCourse() {
        return Promise.resolve({ id: 'draft', title: 'Draft course' });
      },
      loadLessons() {
        return Promise.resolve([]);
      },
    };

    expect(await loadDashboardWithPromise(api)).toEqual({
      courseTitle: 'Draft course',
      lessonCount: 0,
      status: 'ready',
    });
  });

  it('passes a course loading error to the caller and skips the lessons step', async () => {
    const calls = [];
    const api = {
      loadCourse() {
        calls.push('course');
        return Promise.reject(new Error('Course is offline'));
      },
      loadLessons() {
        calls.push('lessons');
        return Promise.resolve([]);
      },
    };

    let message = null;
    try {
      await loadDashboardWithPromise(api);
    } catch (error) {
      message = error.message;
    }

    expect(message).toBe('Course is offline');
    expect(calls).toEqual(['course']);
  });
});
