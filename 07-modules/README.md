# 07 — Modules: import and export

A module is a JavaScript file that has its own scope and explicitly shares selected values. Modules prevent one large script file and make UI helpers easy to test and reuse.

## Files in this lesson

- `utilities.js` has named exports (`courseName`, `formatRupees`, `addTax`) and one default export (`makeStatus`).
- `main.js` imports them and connects UI events.
- `index.html` loads `main.js` with `type="module"`.

```js
// utilities.js
export const formatRupees = amount => `₹${amount.toFixed(2)}`;
export default function makeStatus(text) { return `Status: ${text}`; }

// main.js
import makeStatus, { formatRupees as money } from './utilities.js';
```

Expected page results include the course name, `₹499.00`, `₹118.00`, a formatted price, and `Status: Module loaded successfully`.

## Practical UI examples

- A currency formatter stays in a reusable helper module.
- A default status formatter is imported by the page that needs it.

React applications use modules constantly: each component, helper, API client, and stylesheet can be its own file. Named exports are helpful when a file shares many utilities; default exports fit one main thing.

## Run with Live Server

Open the project folder in VS Code, right-click this `index.html`, then choose **Open with Live Server**. Do not double-click module examples: browsers often block module files on a `file://` URL.

## Common errors

- `Cannot use import statement outside a module`: add `type="module"` to the script tag.
- `Failed to fetch module`: check `./utilities.js` spelling and serve with Live Server.
- Import name does not exist: named imports must exactly match exported names; aliases use `as`.

## Practice (solutions)

1. Export `siteTitle` by name: `export const siteTitle = 'My site';`.
2. Import it as `title`: `import { siteTitle as title } from './utilities.js';`.

## Revision

`export` chooses a public API; `import` names what another module uses. A module has one possible default export, many named exports, and is safest when served locally.
