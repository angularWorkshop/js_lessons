import { describe, expect, it } from 'vitest';
import { applyIncomingComment, escapeHtml } from '../../src/index.js';

describe('safe comment feed', () => {
  it('escapes dangerous html characters', () => {
    expect(escapeHtml('<b>Hi & bye</b>')).toBe('&lt;b&gt;Hi &amp; bye&lt;/b&gt;');
    expect(escapeHtml('"quote" and \'apostrophe\'')).toBe('&quot;quote&quot; and &#39;apostrophe&#39;');
  });

  it('escapes & first, leaves plain text alone and turns non-strings into text', () => {
    expect(escapeHtml('&lt;')).toBe('&amp;lt;');
    expect(escapeHtml('Plain text')).toBe('Plain text');
    expect(escapeHtml('')).toBe('');
    expect(escapeHtml(42)).toBe('42');
  });

  it('rejects messages from the wrong origin or wrong type', () => {
    const state = { items: [], rejectedCount: 0 };

    expect(
      applyIncomingComment(state, {
        origin: 'https://evil.example',
        data: { type: 'comment:new', payload: { id: '1', author: 'A', text: 'Hi' } },
      }, 'https://trusted.example'),
    ).toEqual({ items: [], rejectedCount: 1 });

    expect(
      applyIncomingComment(state, {
        origin: 'https://trusted.example',
        data: { type: 'ping', payload: { id: '1', author: 'A', text: 'Hi' } },
      }, 'https://trusted.example'),
    ).toEqual({ items: [], rejectedCount: 1 });
  });

  it('rejects invalid payload shapes', () => {
    expect(
      applyIncomingComment(
        { items: [], rejectedCount: 0 },
        {
          origin: 'https://trusted.example',
          data: { type: 'comment:new', payload: { id: '1', author: 'A' } },
        },
        'https://trusted.example',
      ),
    ).toEqual({ items: [], rejectedCount: 1 });
  });

  it('appends a safe comment for valid incoming events', () => {
    expect(
      applyIncomingComment(
        { items: [], rejectedCount: 0 },
        {
          origin: 'https://trusted.example',
          data: {
            type: 'comment:new',
            payload: {
              id: 'comment-1',
              author: '<Admin>',
              text: 'Ship <script>alert(1)</script>',
            },
          },
        },
        'https://trusted.example',
      ),
    ).toEqual({
      items: [{
        id: 'comment-1',
        authorHtml: '&lt;Admin&gt;',
        textHtml: 'Ship &lt;script&gt;alert(1)&lt;/script&gt;',
      }],
      rejectedCount: 0,
    });
  });

  it('appends to the end without changing the old state and survives broken events', () => {
    const allowed = 'https://trusted.example';
    const state = { items: [{ id: 'c-1', authorHtml: 'Ann', textHtml: 'First' }], rejectedCount: 2 };

    const next = applyIncomingComment(
      state,
      { origin: allowed, data: { type: 'comment:new', payload: { id: 'c-2', author: 'Bob', text: 'Second' } } },
      allowed,
    );

    expect(next).toEqual({
      items: [
        { id: 'c-1', authorHtml: 'Ann', textHtml: 'First' },
        { id: 'c-2', authorHtml: 'Bob', textHtml: 'Second' },
      ],
      rejectedCount: 2,
    });
    expect(state.items).toHaveLength(1);

    expect(applyIncomingComment(state, { origin: allowed, data: null }, allowed)).toEqual({
      items: [{ id: 'c-1', authorHtml: 'Ann', textHtml: 'First' }],
      rejectedCount: 3,
    });
    expect(
      applyIncomingComment(
        state,
        { origin: allowed, data: { type: 'comment:new', payload: { id: 3, author: 'Bob', text: 'Hi' } } },
        allowed,
      ).rejectedCount,
    ).toBe(3);
    expect(state.rejectedCount).toBe(2);
  });
});
