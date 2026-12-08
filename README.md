# Capstone 2.1 - Task Manager State and Storage

## Goal

This capstone turns task data, filters, and persistence into one coherent browser-style state model.
You will add tasks, toggle completion, filter the list, and restore the saved view.

## What you are training

- manage list state and derived filtered view
- keep ids stable while adding tasks
- persist useful UI context to storage with a safe fallback

## Task

Finish `src/index.js`.

1. Implement the base state helpers.
2. Implement add/toggle/filter behavior.
3. Persist and restore the user view in storage.
4. Never change the incoming state: return a new one. An empty title returns the same state; a missing key or unknown saved values fall back to `{ filter: 'all', draft: '' }`.

Everything runs in StackBlitz: checks rerun every time you save a file.
