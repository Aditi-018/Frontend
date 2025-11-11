// Q10: Citizen Eligibility Validator

// Inputs
let age = 19;
let isCitizen = true; // true means the person is a citizen

// Nested if-else with logical operators
if (isCitizen && age >= 18) {
  console.log("✅ Eligible for all services.");
} else if (isCitizen && age >= 18 && age <= 20) {
  console.log("🗳️ Eligible to vote only.");
} else if (!isCitizen && age >= 18) {
  console.log("⚖️ Only age criteria met.");
} else {
  console.log("❌ Not eligible yet.");
}
