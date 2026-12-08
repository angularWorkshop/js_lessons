# Capstone 3.2 - Dashboard Widget Lifecycle

## Goal

This capstone treats timers and listeners as owned resources.
You will mount a widget, destroy it safely, and report whether the module is ready for release.

## What you are training

- register widget resources explicitly on mount
- clean them up symmetrically and idempotently on destroy
- derive release readiness from quality checks and remaining active resources

## Task

Finish `src/index.js`.

1. Implement mount and destroy.
2. Keep destroy idempotent.
3. Implement the final release snapshot.
4. Refresh runs every 1000 ms; release is allowed only with no failed checks and no active resources.

Everything runs in StackBlitz: checks rerun every time you save a file.
