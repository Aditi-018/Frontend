// Q8: Employee Salary Projection

// Declare current salary and annual increment rate
let currentSalary = 30000; // per month
let incrementRate = 10; // in percent

// Store projection data
let salaryTable = [];

// Calculate salary for next 5 years using for loop
for (let year = 1; year <= 5; year++) {
  currentSalary += (currentSalary * incrementRate) / 100; // apply increment
  let roundedSalary = Math.round(currentSalary); // round off
  salaryTable.push({ Year: year, Salary: "₹" + roundedSalary });
}

// Display results as a formatted table
console.table(salaryTable);
