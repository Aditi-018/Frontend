// Q3: Monthly Expense Tracker

// Expenses for 5 categories
let expenses = [5000, 2000, 8000, 3000, 1500]; // food, travel, rent, bills, leisure

// Calculate total
let total = expenses[0] + expenses[1] + expenses[2] + expenses[3] + expenses[4];

// Calculate average
let average = total / expenses.length;

// Add 10% tax
let taxAmount = total * 0.10;
let finalAmount = total + taxAmount;

// Round values
total = total.toFixed(2);
average = average.toFixed(2);
finalAmount = finalAmount.toFixed(2);

// Display results
console.log("Total Expenses: ₹" + total);
console.log("Average Expense: ₹" + average);
console.log("Final Amount after 10% tax: ₹" + finalAmount);
