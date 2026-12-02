# 06 — Array methods: map, filter, find, and forEach

Array methods turn repeated loops into intent-revealing UI code. They do not mutate the original array (unless the callback itself mutates an item).

## Which method?

| Method | Callback decides | Return value | Typical UI use |
| --- | --- | --- | --- |
| `map` | transformed value | same-length new array | render cards/labels |
| `filter` | true/false | matching new array | search/category filter |
| `find` | true/false | first match or `undefined` | locate an item by ID |
| `forEach` | side effect | `undefined` | log or update external value |

```js
const labels = products.map(p => p.name);
const cheap = products.filter(p => p.price < 100);
const mouse = products.find(p => p.id === 2);
```

Expected output from the page is `map: 2,4,6`, `filter: 2`, `find: Notebook`, and `forEach count: 3`.

## Practical UI examples

- The searchable product list filters name or category on every input.
- The ID button finds one product and displays its detail.

In React, `items.map(item => <Card key={item.id} ... />)` renders a list. Never use `forEach` when you need an array of JSX or text: it returns `undefined`.

## Common mistakes

- Forgetting `return` in a brace-bodied `map` callback.
- Using `find` when you need every match; choose `filter`.
- Calling `filter` and expecting one object instead of an array.

## Practice (solutions)

1. Capitalize `['save', 'cancel']`: `words.map(word => word.toUpperCase())`.
2. Keep scores at least 50: `scores.filter(score => score >= 50)`.

## Revision

`map` transforms every item, `filter` keeps many or none, `find` returns one or `undefined`, and `forEach` is for side effects only.
