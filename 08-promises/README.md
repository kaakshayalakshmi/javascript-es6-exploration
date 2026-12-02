# 08 — Promises

JavaScript executes synchronous code immediately, but browser work such as a network request finishes later. A Promise represents that future result so UI code can react without freezing the page.

## States and syntax

```js
const request = new Promise((resolve, reject) => {
  setTimeout(() => resolve('Data loaded'), 500);
});
request
  .then(value => console.log(value))
  .catch(error => console.error(error))
  .finally(() => console.log('Always runs'));
```

A Promise is **pending**, then becomes **fulfilled** (`resolve`) or **rejected** (`reject`) exactly once. The run button shows a pending message then a fulfilled result. The failure button demonstrates `catch`; `finally` always runs cleanup.

## Practical UI examples

- The order button simulates loading data and changes the page after success.
- The checkout chain transforms a subtotal into a taxed total in separate `.then()` steps.

Real UI work uses Promises for Fetch, uploads, authentication, and delayed animations. React effects often call Promise-returning API helpers, then update loading/success/error state.

## Common mistakes

- Forgetting `return` in a `.then()` when the next step needs its result.
- Handling only success and leaving users stuck on loading; include `catch` and cleanup.
- Expecting asynchronous data immediately outside `.then()`.

## Practice (solutions)

1. Create `Promise.resolve('Ready')` and log it in `.then(value => console.log(value))`.
2. Make a rejected Promise and handle it: `Promise.reject(new Error('Oops')).catch(error => console.log(error.message))`.

## Revision

Use `.then` for success, `.catch` for failures, and `.finally` for cleanup. Return values from each `.then` flow into the next one.
