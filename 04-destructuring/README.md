# 04 — Destructuring

Destructuring assigns values from arrays or properties from objects to named variables. It avoids repeating paths such as `user.profile.name` throughout UI code.

## Syntax and runnable examples

```js
const [first, second = 'Unknown'] = ['HTML']; // first: HTML, second: Unknown
const { name, city: location } = user;        // rename city to location
const { settings: { theme } } = app;          // nested value
function display({ name, role }) { return `${name}: ${role}`; } // parameter
```

The page demonstrates an array default, an object rename, and a nested email. Expected output names `HTML`, `No second item`, `Asha from Chennai`, and `asha@example.com`.

## Practical UI examples

- The profile card extracts `name`, `role`, and `skills` before rendering.
- The API response example extracts nested user and metadata values once.

React components frequently destructure props: `function Card({ title, price }) { ... }`. Destructure only values you use; it makes component inputs obvious.

## Common mistakes

- Object property names must match unless you rename: `{ city: location }`.
- Destructuring a missing nested object throws. Use defaults or optional chaining for uncertain data.
- Array destructuring is position-based, while object destructuring is property-name-based.

## Practice (solutions)

1. Extract `title` and `price` from a product. `const { title, price } = product;`
2. Skip the first colour and store the second. `const [, second] = colours;`

## Revision

Square brackets destructure arrays; curly braces destructure objects. Defaults, renaming, nesting, and parameter destructuring keep data-reading code compact.
