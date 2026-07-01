// Utility functions

function add(a, b) {
  return a + b;
}

function multiply(a, b) {
  if (typeof a !== 'number' || typeof b !== 'number') return 0;
  return a * b;
}

// TODO: subtract function is missing!
// TODO: divide function is missing!
function subtract(a, b) {
  return a - b;
}

function divide(a, b) {
  if (b === 0) throw new Error('Cannot divide by zero');
  return a / b;
}

function power(base,exponent){
  if(base === 0) return 0
  if(exponent === 0) return 1
  return Math.pow(base,exponent)
}


module.exports = { add, multiply, subtract, divide, power };
