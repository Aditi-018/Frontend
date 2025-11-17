"use strict";

// Given API data
const apiData = ["25", "true", "false", "NaN", " ", "100px", "3.14", null, undefined];

// Arrays to store valid and invalid numeric conversions
const validNumbers = [];
const invalidNumbers = [];

/*
Logic:
1. Loop through the data.
2. Convert each value to Number, Boolean, and String.
3. If Number conversion gives NaN → store in invalid list.
4. Else → store in valid list.
*/

for (let i = 0; i < apiData.length; i++) {
    let value = apiData[i];

    // Convert to number
    let numValue = Number(value);

    if (isNaN(numValue)) {
        // Invalid numeric value
        invalidNumbers.push(value);
        console.log(`Invalid number detected:`, value);
    } else {
        validNumbers.push(numValue);
    }

    // Other conversions
    let boolValue = Boolean(value);
    let strValue = String(value);

    console.log(`Original: ${value}, Number: ${numValue}, Boolean: ${boolValue}, String: ${strValue}`);
}

console.log("\nValid Numbers:", validNumbers);
console.log("Invalid Numbers:", invalidNumbers);
