# 03 — Arrow functions

Arrow functions are a shorter function-expression syntax. They are especially useful for event handlers and array callbacks. They also capture `this` from the surrounding scope rather than creating their own `this`.

## Syntax and examples

```js
const greet = name => `Hello, ${name}`;      // one parameter, implicit return
const add = (a, b) => a + b;                 // two parameters need parentheses
const save = () => { console.log('Saved'); };// no parameters and a block
```

Expected outputs in the page are `square(4): 16`, `add(3, 5): 8`, and `SAVE, CANCEL` from `map`.

## `this`: important difference

```js
const menu = {
  title: 'Profile',
  show() { return this.title; } // normal method gets menu as this
};
```

Do not replace `show()` with an arrow when it needs `menu` as `this`: an arrow would inherit `this` from outside the object. Arrows are good inside a normal method's callback when you want to keep the method's `this`.

## Practical UI examples

- `withTax` is an arrow reused by the calculator.
- The button listener uses an arrow callback and updates a click counter.

In React, arrows commonly appear in `map`, `filter`, event handlers, and tiny formatter helpers. Keep multiline arrows readable; use braces plus `return` when there is more than one statement.

## Common mistakes

- Writing `{ value: 1 }` after `=>` expects a function block, not an object. Return `({ value: 1 })`.
- Forgetting `return` inside braces.
- Using an arrow as an object method that relies on its own `this`.

## Practice (solutions)

1. Write `isAdult` that returns true for 18 or more. `const isAdult = age => age >= 18;`
2. Convert `numbers.map(function(n) { return n * 2; })`. `numbers.map(n => n * 2);`

## Revision

Use arrows for concise callbacks. Parenthesize zero or multiple parameters. An expression body returns automatically; a `{}` body needs `return`.
