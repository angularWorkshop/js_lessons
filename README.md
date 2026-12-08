# Topic 13.1 - Count Nested Comments

## Goal

This exercise teaches you to use recursion on a self-repeating data structure.
You will count every comment in a nested discussion tree.

## What you are training

- identify recursive structure in nested data
- combine a base case with a repeated recursive step
- keep the solution correct for any depth

## Task

Finish `src/index.js`.

1. Walk every comment on the current level.
2. Count the current comment and the comments inside its children.
3. Return the total number of comments across the whole tree.
4. Missing or `null` `children` count as an empty list; an empty discussion gives 0.

Everything runs in StackBlitz: checks rerun every time you save a file.
