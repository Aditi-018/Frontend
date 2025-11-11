// Q2: Multi-Type Data Summary

// Declaring different types of data
let userName = "Riya";         // string
let age = 20;                  // number
let isStudent = true;          // boolean
let hobbies = ["reading", "music", "travel"];  // array
let profile = { city: "Delhi", grade: "A" };   // object
let emptyValue = null;         // null
let notDefined;                // undefined

// Creating a data summary
let dataSummary = [
  { Label: "userName", Value: userName, Type: typeof userName },
  { Label: "age", Value: age, Type: typeof age },
  { Label: "isStudent", Value: isStudent, Type: typeof isStudent },
  { Label: "hobbies", Value: hobbies, Type: Array.isArray(hobbies) ? "array" : typeof hobbies },
  { Label: "profile", Value: profile, Type: typeof profile },
  { Label: "emptyValue", Value: emptyValue, Type: typeof emptyValue },
  { Label: "notDefined", Value: notDefined, Type: typeof notDefined }
];

// Display summary as a table
console.table(dataSummary);
