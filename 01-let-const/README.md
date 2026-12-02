# 01 — let and const

`let` and `const` replace most uses of `var`. They exist to make variable lifetime and reassignment clear, helping prevent bugs in UI code.

## Syntax and runnable examples

```js
let score = 0;       // declare and initialize; may be reassigned
score = score + 10;  // 10

const apiUrl = '/api/users'; // must be initialized and cannot be reassigned

{ const label = 'Save'; } // label exists only in this block
```

Expected output from the page:

1. `visits after reassignment: 2`
2. `block message: Visible inside this block`
3. `learner after property update: Asha — Practising`

Important parts: `let` has block scope, so it is safer than function-scoped `var` in loops and conditions. `const` protects the variable binding. `const user = {}` allows `user.name = 'Asha'`, but not `user = { name: 'Sam' }`.

## Scope, hoisting, and TDZ

`var` is function-scoped and is initialized to `undefined` during hoisting. `let` and `const` are also known to the scope before their line, but cannot be read in the **Temporal Dead Zone** (TDZ). This throws a `ReferenceError`:

```js
// console.log(city); // ReferenceError: TDZ
let city = 'Chennai';
```

## Practical UI examples

- The seat counter uses `let seatsAvailable` because clicks reassign it.
- The settings object uses `const settings` because the app keeps one settings object but changes a property.

In React, local values and state updates commonly use `const`; immutable state replacement uses a new constant value. Avoid `var` because its scope can surprise readers.

## Common mistakes

- Reassigning a `const`: use `let` only if reassignment is intended.
- Expecting a `let` inside `{}` outside it: move the declaration to an outer scope.
- Treating `const` as a frozen object: use `Object.freeze` when you need shallow property protection.

## Practice (solutions below)

1. Make a `let` named `theme`, change it from `light` to `dark`, and log it.
2. Create a `const` array of tags and add one tag.

Solutions: `let theme = 'light'; theme = 'dark';` and `const tags = ['html']; tags.push('css');`.

## Revision

Default to `const`. Use `let` for a changing counter, selection, or loop index. Never access `let`/`const` before the declaration, and use DevTools Console to test scope one block at a time.
