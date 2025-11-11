// Q1: Personalized Login Greeting

// Get the user's name
let userName = "Riya";

// Get current hour (0–23)
let currentHour = new Date().getHours();

// Decide greeting based on time
let greeting;

if (currentHour < 12) {
  greeting = `Good Morning, ${userName}!`;
} else if (currentHour < 17) {
  greeting = `Good Afternoon, ${userName}!`;
} else {
  greeting = `Good Evening, ${userName}!`;
}

// Display the result
console.log(greeting);
