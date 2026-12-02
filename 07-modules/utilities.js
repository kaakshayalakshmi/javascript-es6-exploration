export const courseName = 'JavaScript ES6+ Exploration';
export const formatRupees = amount => `₹${Number(amount).toFixed(2)}`;
export const addTax = amount => amount * 1.18;

// A module can have one default export.
export default function makeStatus(message) {
  return `Status: ${message}`;
}
