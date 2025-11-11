// Q4: Academic Performance Evaluator

// Marks of 5 subjects
let marks = [85, 92, 78, 88, 91]; // example values

// Check if any subject < 35
let hasFailed = marks.some(mark => mark < 35);

// Calculate total and average
let totalMarks = marks.reduce((sum, mark) => sum + mark, 0);
let percentage = totalMarks / marks.length;

// Determine performance
let result;

if (hasFailed) {
  result = "Detained (one or more subjects below 35)";
} else if (percentage >= 85) {
  result = "Promoted with Distinction";
} else if (percentage >= 50) {
  result = "Promoted";
} else {
  result = "Detained";
}

// Display results
console.log("Marks:", marks);
console.log("Average Percentage:", percentage.toFixed(2) + "%");
console.log("Result:", result);
