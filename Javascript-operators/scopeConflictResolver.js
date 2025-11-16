// Global variable
let bonus = 5000;

// Function to calculate salary
function calculateSalary(isPermanent) {
    // Local variable
    let salary = 40000;

    // Add bonus only for permanent employees
    if (isPermanent === true) {
        salary += bonus;
    }

    console.log(`Total Salary (Permanent = ${isPermanent}): ${salary}`);
}

// Run demonstrations
calculateSalary(true);   // Should add bonus
calculateSalary(false);  // Should NOT add bonus

console.log("Global bonus is still:", bonus); // Show global scope remains unchanged
