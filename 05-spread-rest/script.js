const output = document.querySelector('#output');
const show = lines => { output.textContent = lines.join('\n'); console.log(lines.join('\n')); };
document.querySelector('#runExamples').addEventListener('click', () => {
  const frontend = ['HTML', 'CSS']; const skills = [...frontend, 'JavaScript'];
  const baseUser = { name: 'Asha', city: 'Chennai' }; const updatedUser = { ...baseUser, city: 'Bengaluru' };
  const total = (...prices) => prices.reduce((sum, price) => sum + price, 0);
  show([`1. merged array: ${skills.join(', ')}`, `2. copied object city: ${updatedUser.city}; original: ${baseUser.city}`, `3. rest total: ${total(100, 250, 50)}`]);
});
let cart = [{ name: 'Pen', price: 20 }];
const renderCart = () => { document.querySelector('#cartOutput').innerHTML = cart.map(item => `<div class="demo-item">${item.name} — ₹${item.price}</div>`).join(''); };
renderCart();
document.querySelector('#addCart').addEventListener('click', () => { cart = [...cart, { name: 'Notebook', price: 60 }]; renderCart(); });
document.querySelector('#updateProfile').addEventListener('click', () => {
  const original = { name: 'Asha', city: 'Chennai' }; const changed = { ...original, city: 'Bengaluru' };
  document.querySelector('#profileOutput').textContent = `Original: ${original.city}; updated copy: ${changed.city}`;
});
