// Q9: Random Math Quiz Generator

// Generate two random numbers between 1–20
let num1 = Math.floor(Math.random() * 20) + 1;
let num2 = Math.floor(Math.random() * 20) + 1;

// Choose a random operator from the list
let operators = ['+', '-', '*', '/'];
let randomOperator = operators[Math.floor(Math.random() * operators.length)];

let answer;

// Use switch to calculate result
switch (randomOperator) {
  case '+':
    answer = num1 + num2;
    break;
  case '-':
    answer = num1 - num2;
    break;
  case '*':
    answer = num1 * num2;
    break;
  case '/':
    answer = (num1 / num2).toFixed(2);
    break;
  default:
    answer = "Invalid Operator";
}

// Display question and correct answer
console.log(`Question: ${num1} ${randomOperator} ${num2} = ?`);
console.log("Correct Answer:", answer);
