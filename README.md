# Capstone 2.2 - Task Manager Async Screen

## Goal

This capstone turns task loading into a clear screen-state flow around an API.
You will distinguish invalid, empty, success, and error states with async/await.

## What you are training

- keep screen states explicit around API calls
- avoid network requests for invalid input
- map API results into one final screen snapshot

## Task

Finish `src/index.js`.

1. Implement `buildTaskSearchState`.
2. Implement `loadTaskDashboard` with async/await.
3. Distinguish invalid, empty, success, and error correctly.
4. A query shorter than 2 characters after trimming (including `null`) is invalid, and the API is not called. A result without `items` is empty.

Everything runs in StackBlitz: checks rerun every time you save a file.
