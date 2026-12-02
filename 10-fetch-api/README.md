# 10 — Fetch API

`fetch()` is the browser's built-in way to make HTTP requests. It returns a Promise for a `Response`; call `response.json()` to asynchronously read JSON data.

## GET request syntax

```js
const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
if (!response.ok) throw new Error(`HTTP ${response.status}`);
const post = await response.json();
```

The page's GET button asks the public JSONPlaceholder test API for eight posts, shows a loading message, renders success cards, and filters those already-loaded cards as you type.

## POST request syntax

```js
await fetch('/api/posts', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ title: 'Hello' })
});
```

The POST button sends a test post to JSONPlaceholder and displays its returned ID. JSONPlaceholder simulates creation; it does not permanently save the record.

## Request, response, status, and JSON

A **request** has a URL, method, headers, and optional body. A **response** has a status such as 200 (success), 201 (created), 404 (not found), or 500 (server error). JSON is text shaped like JavaScript objects and arrays. `response.ok` is true for status codes 200–299.

Important: Fetch rejects for network failures, but a 404 is still a successful network response. That is why `requestJson` explicitly checks `response.ok`; the final button demonstrates this.

## Practical UI examples

- A loading/success/error status surrounds a post list request.
- A live text filter uses `filter()` on loaded API data.
- A form-like POST sends JSON with headers and `JSON.stringify`.

React apps often make Fetch calls in an effect or event handler and store `loading`, `data`, and `error` in component state. Keep request logic in a small helper like `requestJson`.

## CORS and common errors

CORS is a browser security policy: an API must permit the website's origin. A CORS error cannot usually be fixed only in frontend code; use an API that enables CORS or configure your backend. Also use Live Server: `file://` pages can have an opaque origin and cause Fetch/module errors.

## Practice (solutions)

1. Load user 1: `const user = await requestJson(`${API}/users/1`);`.
2. Show an empty state when filtered posts are empty: render `<p>No matching posts.</p>`.

## Revision

Fetch → check `response.ok` → parse JSON → render data. Use `try/catch` for network or deliberate HTTP errors and always give users a clear loading, success, or error state.
