// Q2 - applyOperation.js

function applyOperation(numbers, operation) {
    const result = [];
    
    for (let num of numbers) {
        result.push(operation(num));
    }
    
    return result;
}

// Callback functions
const double = num => num * 2;
const square = num => num * 2;

// Test cases
console.log(applyOperation([1, 2, 3, 4], double));   // [2, 4, 6, 8]
console.log(applyOperation([1, 2, 3, 4], square));   // [1, 4, 9, 16]
