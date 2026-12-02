# 09 — async and await

`async` and `await` are a clearer syntax on top of Promises. An `async` function always returns a Promise. Inside it, `await` pauses that function until its Promise settles; it does not block the rest of the page.

## Syntax and runnable examples

```js
async function loadProfile() {
  try {
    const response = await getProfile();
    return response.name;
  } catch (error) {
    console.error(error.message);
  } finally {
    hideSpinner();
  }
}
```

The lesson's first button logs a loading state, waits for a simulated lesson, then displays `Loaded: async/await (Beginner)`. `finally` logs its cleanup action. The second button uses `Promise.all` to load independent profile and notification values together.

## Practical UI examples

- The user-card button sets a loading message, awaits a user, and then renders the card.
- The error button catches a rejected request and gives a friendly retry message.

This pattern is common in React event handlers and effects: set loading state, await an API function, set data, catch errors, then clear loading. Async/await is usually easier to read than long `.then()` chains, but it is still Promise code underneath.

## Multiple operations

Use sequential awaits when task B depends on task A. Use `Promise.all([a(), b()])` when both can start together. `Promise.all` rejects if any input rejects, so wrap it in `try/catch`.

## Common mistakes

- Using `await` outside an async function (unless top-level await is supported in a module).
- Forgetting `try/catch`, leaving a rejected Promise unhandled.
- Awaiting independent calls one-by-one when `Promise.all` would be faster.

## Practice (solutions)

1. Write `async function getNumber() { return 4; }`; then `await getNumber()` yields `4`.
2. Await two delays together: `const [a, b] = await Promise.all([first(), second()]);`.

## Revision

Mark the function `async`, await its Promise results, catch errors, and use finally for actions that must happen after success or failure.
