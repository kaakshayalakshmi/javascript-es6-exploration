const output = document.querySelector('#output');

function show(lines) {
  output.textContent = lines.join('\n');
  console.log(lines.join('\n'));
}

document.querySelector('#runExamples').addEventListener('click', () => {
  // Example 1: let can be reassigned.
  let visits = 1;
  visits = visits + 1;

  // Example 2: a block-scoped variable exists only inside these braces.
  let blockResult = '';
  { const message = 'Visible inside this block'; blockResult = message; }

  // Example 3: const prevents reassignment, not property changes.
  const learner = { name: 'Asha', level: 'Beginner' };
  learner.level = 'Practising';

  show([
    `1. visits after reassignment: ${visits}`,
    `2. block message: ${blockResult}`,
    `3. learner after property update: ${learner.name} — ${learner.level}`,
    'TDZ reminder: read a let/const only after its declaration.'
  ]);
});

let seatsAvailable = 3;
const seatMessage = document.querySelector('#seatMessage');
document.querySelector('#reserveSeat').addEventListener('click', () => {
  if (seatsAvailable > 0) seatsAvailable -= 1;
  seatMessage.textContent = seatsAvailable ? `${seatsAvailable} seats available` : 'Sold out';
});
document.querySelector('#resetSeats').addEventListener('click', () => { seatsAvailable = 3; seatMessage.textContent = '3 seats available'; });

const settings = { compactMode: false };
document.querySelector('#toggleCompact').addEventListener('click', () => {
  settings.compactMode = !settings.compactMode;
  document.querySelector('#settingsMessage').textContent = `compactMode: ${settings.compactMode}`;
});
