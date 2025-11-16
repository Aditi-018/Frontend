// Generate 8 random scores between 30 and 100
let scores = Array.from({ length: 8 }, () =>
    Math.floor(Math.random() * 71) + 30
);

console.log("Scores:", scores);

// Highest & lowest
let highest = Math.max(...scores);
let lowest = Math.min(...scores);

// Average using reduce()
let average =
    scores.reduce((sum, val) => sum + val, 0) / scores.length;

// Students who passed (>=50)
let passedCount = scores.filter(score => score >= 50).length;

// Summary
let report = `
Student Performance Report
--------------------------
Scores: ${scores.join(", ")}
Highest Score: ${highest}
Lowest Score:  ${lowest}
Average Score: ${average.toFixed(2)}
Passed Students: ${passedCount} out of ${scores.length}
`;

console.log(report);
