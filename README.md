# JavaScript ES6+ Exploration

A beginner-friendly, browser-based practice workspace for ten ES6+ concepts. Each folder has its own page, runnable JavaScript, explanation, expected results, exercises, and practical UI examples.

## Open and run

1. In VS Code, choose **File → Open Folder** and select `JavaScript-ES6-Exploration`.
2. Start at `index.html`. Right-click it and choose **Open with Live Server** (install the VS Code Live Server extension if needed).
3. Use the dashboard links. Open browser DevTools with `F12` and choose **Console** to see logs.
4. Change one value at a time, save, predict the result, then refresh.

Topics 1–6 can also be opened by double-clicking their `index.html`; Live Server is still convenient. Topics 7–10 should use Live Server: ES modules and Fetch requests commonly fail from a `file://` URL because browsers enforce origin and CORS rules.

## What to observe

- Buttons update the on-page output and the Console.
- The examples use small UI-shaped data: profiles, products, carts, and API responses.
- Errors are shown intentionally only when teaching error handling; no lesson should throw an unhandled error in normal use.

## Final revision

### 20 questions and short answers

1. **Why prefer `const`?** It prevents accidental reassignment of the binding.
2. **Can a `const` object change?** Its properties can; the variable cannot point to a new object.
3. **What is TDZ?** The period before a `let`/`const` declaration is initialized.
4. **Why use template literals?** They combine variables and multiline text readably.
5. **What does an arrow inherit?** The surrounding `this` value.
6. **When not to use an arrow?** As an object method that needs its own `this`.
7. **What is destructuring?** Assigning selected array or object values to variables.
8. **What does `...` mean?** Spread when expanding; rest when collecting.
9. **Is spread deep copying?** No, nested references remain shared.
10. **What does `map` return?** A new array with one output per input.
11. **What does `filter` return?** A new array of matching values.
12. **What does `find` return?** The first match or `undefined`.
13. **What is a module?** A file with private scope that explicitly imports/exports.
14. **Why `type="module"`?** It enables module loading in the browser.
15. **Promise states?** Pending, fulfilled, rejected.
16. **What does `await` pause?** Only the async function, until a Promise settles.
17. **Why `try/catch` with await?** To handle rejected Promises clearly.
18. **What does `Promise.all` do?** Waits for all inputs, rejecting when one rejects.
19. **Does `fetch` reject on HTTP 404?** No; test `response.ok`.
20. **What is JSON?** A text data format often used by APIs.

### 10 small coding challenges with solutions

1. Change a block-scoped value: `{ let count = 0; count += 1; console.log(count); }`
2. Build a greeting: `const greeting = `Hi ${name} from ${city}!`;`
3. Convert a function: `const double = n => n * 2;`
4. Take `name` from a user: `const { name } = user;`
5. Add an item immutably: `const nextItems = [...items, item];`
6. Render product names: `const rows = products.map(product => `<li>${product.name}</li>`);`
7. Share a tax rate: `export const taxRate = 0.18;` then `import { taxRate } from './tax.js';`
8. Resolve after half a second: `const later = new Promise(resolve => setTimeout(() => resolve('Ready'), 500));`
9. Load two values together: `const [user, alerts] = await Promise.all([getUser(), getAlerts()]);`
10. Fetch safely: `const response = await fetch(url); if (!response.ok) throw new Error(response.status); const post = await response.json();`

### Common UI intern interview prompts

1. Explain `var`, `let`, and `const`.
2. What is lexical `this` in an arrow function?
3. Explain shallow copy and immutable UI updates.
4. Compare `map`, `filter`, `find`, and `forEach`.
5. Why split code into modules?
6. What is a Promise lifecycle?
7. When would you choose `async/await` over `.then()`?
8. How do you handle a failed Fetch request?
9. What is CORS and why can a browser block a request?
10. Which ES6 concepts appear most in React components?

| Concept | Best practical use |
| --- | --- |
| let / const | Safe local UI state and configuration |
| Template strings | Labels, messages, markup snippets |
| Arrow functions | Event handlers and callbacks |
| Destructuring | Reading props and API fields |
| Spread / rest | Immutable updates and flexible functions |
| Array methods | Rendering and searching lists |
| Modules | Separating components and helpers |
| Promises | Future async outcomes |
| async / await | Readable data-loading workflows |
| Fetch API | Browser HTTP requests |
