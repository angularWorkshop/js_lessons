import { describe, expect, it } from 'vitest';
import {
  createReminderState,
  startReminder,
  stopReminder,
} from '../../src/index.js';

function createScheduler() {
  let nextId = 1;
  const tasks = new Map();

  return {
    setTimeout(callback, delay) {
      const id = nextId++;
      tasks.set(id, { callback, delay });
      return id;
    },
    clearTimeout(id) {
      tasks.delete(id);
    },
    runById(id) {
      const task = tasks.get(id);
      if (!task) {
        return;
      }
      tasks.delete(id);
      task.callback();
    },
    pendingCount() {
      return tasks.size;
    },
    delayOf(id) {
      return tasks.get(id)?.delay ?? null;
    },
  };
}

describe('reminder timeout state', () => {
  it('schedules a reminder and marks it as scheduled', () => {
    const scheduler = createScheduler();
    const state = createReminderState('Drink water');

    startReminder(state, scheduler, 500);

    expect(state.status).toBe('scheduled');
    expect(state.timerId).not.toBe(null);
    expect(scheduler.pendingCount()).toBe(1);
  });

  it('moves the reminder to done when the timeout fires', () => {
    const scheduler = createScheduler();
    const state = createReminderState('Stretch');

    startReminder(state, scheduler, 500);
    const timerId = state.timerId;
    scheduler.runById(timerId);

    expect(state.status).toBe('done');
    expect(state.lastDelivered).toBe('Stretch');
    expect(state.firedCount).toBe(1);
    expect(state.timerId).toBe(null);
  });

  it('can stop a scheduled reminder before it fires', () => {
    const scheduler = createScheduler();
    const state = createReminderState('Pause');

    startReminder(state, scheduler, 300);
    stopReminder(state, scheduler);

    expect(state.status).toBe('stopped');
    expect(state.timerId).toBe(null);
    expect(scheduler.pendingCount()).toBe(0);
  });

  it('replaces the previous timeout when started again', () => {
    const scheduler = createScheduler();
    const state = createReminderState('Walk');

    startReminder(state, scheduler, 500);
    const firstId = state.timerId;
    startReminder(state, scheduler, 800);

    expect(scheduler.pendingCount()).toBe(1);
    expect(state.timerId).not.toBe(firstId);
    expect(scheduler.delayOf(state.timerId)).toBe(800);

    scheduler.runById(firstId);
    expect(state.status).toBe('scheduled');
    expect(state.firedCount).toBe(0);

    scheduler.runById(state.timerId);
    expect(state.status).toBe('done');
    expect(state.firedCount).toBe(1);
  });

  it('stops safely when nothing is scheduled', () => {
    const scheduler = createScheduler();
    const state = createReminderState('Idle');

    stopReminder(state, scheduler);

    expect(state.status).toBe('stopped');
    expect(state.timerId).toBe(null);
    expect(state.firedCount).toBe(0);
  });
});
