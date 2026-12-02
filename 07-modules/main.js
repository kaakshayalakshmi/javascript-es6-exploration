import makeStatus, { courseName, formatRupees, addTax as calculateTaxedPrice } from './utilities.js';

const output = document.querySelector('#output');
document.querySelector('#runExamples').addEventListener('click', () => {
  const lines = [
    `1. named constant: ${courseName}`,
    `2. named function: ${formatRupees(499)}`,
    `3. alias import: ${formatRupees(calculateTaxedPrice(100))}`
  ];
  output.textContent = lines.join('\n');
  console.log(lines.join('\n'));
});
document.querySelector('#showPrice').addEventListener('click', () => { document.querySelector('#priceOutput').textContent = `Price: ${formatRupees(899)}`; });
document.querySelector('#showStatus').addEventListener('click', () => { document.querySelector('#statusOutput').textContent = makeStatus('Module loaded successfully'); });
