import { describe, expect, it } from 'vitest';
import {
  createFallbackDraft,
  parseLessonDraft,
  restoreDraftTitle,
} from '../../src/index.js';

describe('safe lesson draft parser', () => {
  it('returns a normalized draft for valid JSON', () => {
    const result = parseLessonDraft(
      JSON.stringify({
        title: 'Section 11 draft',
        lessons: ['A', 'B'],
        status: 'ready',
      }),
    );

    expect(result).toEqual({
      title: 'Section 11 draft',
      lessons: ['A', 'B'],
      status: 'ready',
    });
  });

  it('returns a fallback draft for broken JSON', () => {
    expect(parseLessonDraft('{ broken json')).toEqual(createFallbackDraft());
  });

  it('returns a fallback draft for invalid object shape', () => {
    const result = parseLessonDraft(
      JSON.stringify({
        title: 42,
        lessons: 'not-an-array',
        status: 'draft',
      }),
    );

    expect(result).toEqual(createFallbackDraft());
    expect(restoreDraftTitle('{ broken json')).toBe('Untitled draft');
  });

  it('keeps only title, lessons and status from a valid draft', () => {
    const result = parseLessonDraft(
      JSON.stringify({
        title: 'Loops draft',
        lessons: [],
        status: 'draft',
        author: 'Max',
      }),
    );

    expect(result).toEqual({
      title: 'Loops draft',
      lessons: [],
      status: 'draft',
    });
  });

  it('returns a fallback draft for null, an empty string and an unknown status', () => {
    expect(parseLessonDraft('null')).toEqual(createFallbackDraft());
    expect(parseLessonDraft('')).toEqual(createFallbackDraft());
    expect(
      parseLessonDraft(
        JSON.stringify({ title: 'Old draft', lessons: [], status: 'archived' }),
      ),
    ).toEqual(createFallbackDraft());
  });
});
