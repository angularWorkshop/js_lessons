# Topic 15.2 - User Card Element

## Goal

This exercise treats a browser component as a small input/output contract.
You will synchronize attributes with internal state and return predictable HTML.

## What you are training

- update internal component fields from attributes
- derive rendered output from current state
- keep the component predictable after multiple updates

## Task

Finish `src/index.js`.

1. Update fields in `attributeChangedCallback`.
2. Build the final HTML in `render`.
3. Reflect the active state in both text and class name.
4. Empty or removed `name` and `role` fall back to `Anonymous` and `Guest`; only `"true"` makes the card active.

Everything runs in StackBlitz: checks rerun every time you save a file.
