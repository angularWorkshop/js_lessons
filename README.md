# Topic 13.2 - ID Generator

## Goal

This exercise teaches you to treat a generator as a lazy source of values.
You will return one new identifier each time the consumer asks for it.

## What you are training

- use `function*` and `yield`
- preserve internal state across `next()` calls
- build values lazily instead of creating an array up front

## Task

Finish `src/index.js`.

1. Create a generator function called `createIdGenerator`.
2. Start from the provided number and increment after every yielded value.
3. Yield IDs in the format `prefix-number`.
4. The sequence never ends (`done` stays `false`), `start` may be 0, and every generator keeps its own counter.

Everything runs in StackBlitz: checks rerun every time you save a file.
