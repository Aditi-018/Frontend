// Q1 - greetUser.js

// Callback function
function showEndMessage() {
    console.log("Welcome to the course!");
}

// Main function
function greetUser(name, callback) {
    console.log(`Hello ${name}`);
    callback(); // Execute the callback
}

// Test the function
greetUser("John", showEndMessage);

/*
Output:
Hello John
Welcome to the course!
*/
