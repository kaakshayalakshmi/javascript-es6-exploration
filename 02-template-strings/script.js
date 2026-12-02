const output = document.querySelector('#output');
const print = lines => { output.textContent = lines.join('\n'); console.log(lines.join('\n')); };

document.querySelector('#runExamples').addEventListener('click', () => {
  const name = 'Asha';
  const lessons = 10;
  const normal = 'Hello, ' + name + '!';
  const multiLine = `Progress report:\n${name} has ${lessons} lessons.`;
  const calculation = `Two lessons today means ${2 * 2} examples practised.`;
  print([`1. ${normal}`, `2. ${multiLine}`, `3. ${calculation}`]);
});

document.querySelector('#makeGreeting').addEventListener('click', () => {
  const name = document.querySelector('#nameInput').value.trim() || 'Learner';
  const role = document.querySelector('#roleInput').value.trim() || 'Developer';
  document.querySelector('#greeting').textContent = `Hello, ${name}! You are learning as a ${role}.`;
});

document.querySelector('#renderProduct').addEventListener('click', () => {
  const product = { name: 'Wireless Mouse', price: 899, inStock: true };
  document.querySelector('#productOutput').innerHTML = `<article class="demo-item"><strong>${product.name}</strong><br>₹${product.price} · ${product.inStock ? 'In stock' : 'Out of stock'}</article>`;
});
