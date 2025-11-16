// Given number
let x = 16.75;

// Calculations
let rounded = Math.round(x);
let squareRoot = Math.sqrt(x);
let power = Math.pow(x, 3);
let randomNum = Math.floor(Math.random() * 41) + 10; // Between 10 and 50

// Formatted output using template literals
let summary = `
Math Utility Dashboard
----------------------
Original Number: ${x}
Rounded: ${rounded}
Square Root: ${squareRoot}
Power (x^3): ${power}
Random (10–50): ${randomNum}
`;

console.log(summary);
