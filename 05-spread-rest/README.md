# 05 — Spread and rest operators

Both use `...`, but their position explains their job. **Spread** expands an iterable or object into another place. **Rest** collects remaining function arguments into an array.

## Syntax and runnable examples

```js
const all = [...firstArray, ...secondArray]; // spread array
const copy = { ...user, active: true };      // spread object/update
const sum = (...numbers) => numbers.reduce((a, n) => a + n, 0); // rest
```

The page shows a merged skills array, an object copy with a changed city, and a rest-parameter total of `400`.

## Practical UI examples

- Adding an item uses `cart = [...cart, newItem]`, preserving the old array.
- Updating a profile uses `{ ...original, city: 'Bengaluru' }`, preserving the original object.

This immutable-update style is essential in React: state should be replaced rather than directly mutated so React can detect a new reference.

## Shallow copy warning

Spread copies only the top level. In `{ ...user }`, `user.preferences` is still the same nested object. Copy nested data too: `{ ...user, preferences: { ...user.preferences, theme: 'dark' } }`.

## Common mistakes

- Confusing rest with spread: in a function parameter it is rest; in an array/object literal or call it is spread.
- Mutating with `cart.push()` when an immutable update is expected.
- Assuming spread deep-copies nested data.

## Practice (solutions)

1. Merge `[1, 2]` and `[3]`: `const merged = [...first, ...second];`
2. Write `largest(...values)`: `const largest = (...values) => Math.max(...values);`

## Revision

Spread expands and copies. Rest gathers. The syntax makes safe UI list/object updates simple, but deep nested structures need an additional copy at each modified level.
