// Q7: Smart Guessing Game

// Generate a random secret number between 1–50
let secretNumber = Math.floor(Math.random() * 50) + 1;

// Example guess (test value)
let userGuess = 23;

// Compare guesses using nested ifs
if (userGuess === secretNumber) {
  console.log("🎯 Correct guess!");
} else {
  let difference = Math.abs(userGuess - secretNumber);

  if (difference <= 3) {
    console.log("🔥 Very close! The secret number was " + secretNumber);
  } else if (userGuess > secretNumber) {
    console.log("📈 Too high! The secret number was " + secretNumber);
  } else {
    console.log("📉 Too low! The secret number was " + secretNumber);
  }
}
