# 02 — Template strings

Template literals use backticks (`` ` ``), not quotation marks. `${expression}` inserts any JavaScript expression into text. They exist because concatenating many strings is difficult to read in UI messages and markup.

## Syntax and examples

```js
const name = 'Asha';
const greeting = `Hello, ${name}!`;           // Hello, Asha!
const total = `Total: ₹${499 + 100}`;         // Total: ₹599
const note = `Line one
Line two`;                                    // preserves the new line
```

The lesson button produces a normal concatenated greeting, a multiline progress report, and a calculation inside `${}`. Each is logged to Console and shown on screen.

## Practical UI examples

- The greeting form combines user input into a personalised welcome message.
- The product card inserts object fields and a conditional stock label into HTML.

In real projects and React, template literals are useful for labels, class names, URLs, notifications, and small markup strings. React normally renders JSX rather than building large HTML strings; never insert untrusted user content through `innerHTML`.

## Common mistakes

- Using `'Hello ${name}'`: single quotes do not interpolate. Use backticks.
- Forgetting braces: use `${total}`, not `$total`.
- Building trusted UI with `innerHTML` from user input: this can cause XSS. Prefer DOM APIs or React JSX for untrusted content.

## Practice (solutions)

1. Produce `Welcome Priya, your score is 12.` Solution: `` `Welcome ${name}, your score is ${score}.` ``
2. Make a three-line address. Solution: write the lines directly between backticks.

## Revision

Template literals are strings with interpolation, expressions, and multiline support. Use them wherever dynamic text must stay readable.
