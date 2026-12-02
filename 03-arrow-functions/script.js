const output = document.querySelector('#output');
const log = lines => { output.textContent = lines.join('\n'); console.log(lines.join('\n')); };

document.querySelector('#runExamples').addEventListener('click', () => {
  const square = number => number * number; // implicit return
  const add = (first, second) => { return first + second; }; // explicit return
  const labels = ['save', 'cancel'].map(label => label.toUpperCase());
  log([`1. square(4): ${square(4)}`, `2. add(3, 5): ${add(3, 5)}`, `3. map with arrow: ${labels.join(', ')}`]);
});

const withTax = amount => amount * 1.18;
document.querySelector('#calculate').addEventListener('click', () => {
  const price = Number(document.querySelector('#price').value);
  document.querySelector('#priceResult').textContent = `Price including 18% tax: ₹${withTax(price).toFixed(2)}`;
});

let clickCount = 0;
document.querySelector('#clickButton').addEventListener('click', () => {
  clickCount += 1;
  document.querySelector('#clickCount').textContent = `Button clicks: ${clickCount}`;
});
