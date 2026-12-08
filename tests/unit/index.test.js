import { describe, expect, it } from 'vitest';
import { applyRealtimeMessage, createNotificationState } from '../../src/index.js';

describe('realtime notifications state', () => {
  it('creates the default notification state', () => {
    expect(createNotificationState()).toEqual({
      items: [],
      unreadCount: 0,
      lastHeartbeat: null,
    });
  });

  it('adds a notification to the front of the list and increments unreadCount', () => {
    const state = {
      items: [{ id: 'old', title: 'Old' }],
      unreadCount: 1,
      lastHeartbeat: null,
    };

    expect(
      applyRealtimeMessage(state, {
        type: 'notification',
        payload: { id: 'new', title: 'New' },
      }),
    ).toEqual({
      items: [
        { id: 'new', title: 'New' },
        { id: 'old', title: 'Old' },
      ],
      unreadCount: 2,
      lastHeartbeat: null,
    });
  });

  it('updates heartbeat separately and ignores unsupported events', () => {
    const state = {
      items: [{ id: 'n-1', title: 'Saved' }],
      unreadCount: 1,
      lastHeartbeat: null,
    };

    expect(
      applyRealtimeMessage(state, {
        type: 'heartbeat',
        payload: '2026-04-06T15:00:00.000Z',
      }),
    ).toEqual({
      items: [{ id: 'n-1', title: 'Saved' }],
      unreadCount: 1,
      lastHeartbeat: '2026-04-06T15:00:00.000Z',
    });

    expect(
      applyRealtimeMessage(state, {
        type: 'typing',
        payload: { userId: 'u-1' },
      }),
    ).toEqual(state);
  });

  it('returns new state objects and leaves the previous state untouched', () => {
    const first = createNotificationState();
    const second = createNotificationState();
    expect(first.items).not.toBe(second.items);

    const afterOne = applyRealtimeMessage(first, {
      type: 'notification',
      payload: { id: 'a', title: 'A' },
    });
    const afterTwo = applyRealtimeMessage(afterOne, {
      type: 'notification',
      payload: { id: 'b', title: 'B' },
    });
    const afterBeat = applyRealtimeMessage(afterTwo, {
      type: 'heartbeat',
      payload: '2026-04-06T15:00:05.000Z',
    });

    expect(first).toEqual({ items: [], unreadCount: 0, lastHeartbeat: null });
    expect(afterOne.items).toEqual([{ id: 'a', title: 'A' }]);
    expect(afterOne.unreadCount).toBe(1);
    expect(afterTwo).not.toBe(afterOne);
    expect(afterTwo.items).toEqual([
      { id: 'b', title: 'B' },
      { id: 'a', title: 'A' },
    ]);
    expect(afterTwo.unreadCount).toBe(2);
    expect(afterTwo.lastHeartbeat).toBeNull();
    expect(afterBeat).not.toBe(afterTwo);
    expect(afterBeat.items).toEqual(afterTwo.items);
    expect(afterBeat.unreadCount).toBe(2);
  });
});
