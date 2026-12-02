const output = document.querySelector('#output');
const write = lines => { output.textContent = lines.join('\n'); console.log(lines.join('\n')); };
document.querySelector('#runExamples').addEventListener('click', () => {
  const [first, second = 'No second item'] = ['HTML'];
  const { name, city: location } = { name: 'Asha', city: 'Chennai' };
  const { contact: { email } } = { contact: { email: 'asha@example.com' } };
  write([`1. array: ${first}, ${second}`, `2. object rename: ${name} from ${location}`, `3. nested object: ${email}`]);
});
const user = { name: 'Asha', role: 'UI Intern', skills: ['HTML', 'CSS', 'JavaScript'] };
document.querySelector('#showProfile').addEventListener('click', () => {
  const { name, role, skills } = user;
  document.querySelector('#profileOutput').innerHTML = `<article class="demo-item"><strong>${name}</strong> — ${role}<br>Learning: ${skills.join(', ')}</article>`;
});
document.querySelector('#showApi').addEventListener('click', () => {
  const response = { data: { user: { id: 7, name: 'Ravi' } }, meta: { total: 1 } };
  const { data: { user: { name, id } }, meta: { total } } = response;
  document.querySelector('#apiOutput').textContent = `User #${id}: ${name}; results returned: ${total}`;
});
