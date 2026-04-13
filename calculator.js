// Storing previous results in an array
const previousResults = [];

function storeResult(result) {
  previousResults.push(result);
  console.log("Result stored: " + result);
}

// Functions for basic math operations
function add(a, b) {
  const result = a + b;
  storeResult(result); // Store the result of addition
  return result;
}

function subtract(a, b) {
  const result = a - b;
  storeResult(result); // Store the result of subtraction
  return result;
}

function multiply(a, b) {
  const result = a * b;
  storeResult(result); // Store the result of multiplication
  return result;
}

function divide(a, b) {
  if (b === 0) {
    return "Denominator cannot be zero";
  }
  const result = a / b;
  storeResult(result); // Store the result of division
  return result;
}



// Example usage:
console.log(add(5, 3)); // Output: 8
console.log(subtract(10, 4)); // Output: 6
console.log(multiply(7, 6)); // Output: 42
console.log(divide(20, 10)); // Output: 2

console.log(previousResults); // Output: [8, 6, 42, 2]
