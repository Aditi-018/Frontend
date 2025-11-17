"use strict";

const operations = ["add", "divide", "power", "root", "subtract"];
const num1 = 25, num2 = 0;

/*
Logic:
1. Loop through operations array.
2. Handle each operation using switch.
3. Throw custom errors for divide by 0, root of negative.
4. Wrap each operation in try...catch.
*/

console.log("=== Smart Calculator ===");

for (let op of operations) {
    try {
        let result;

        switch (op) {
            case "add":
                result = num1 + num2;
                break;

            case "subtract":
                result = num1 - num2;
                break;

            case "divide":
                if (num2 === 0) throw new Error("DivideByZeroError");
                result = num1 / num2;
                break;

            case "power":
                result = num1 ** num2;
                break;

            case "root":
                if (num1 < 0) throw new Error("NegativeRootError");
                result = Math.sqrt(num1);
                break;

            default:
                throw new Error("InvalidOperationError");
        }

        console.log(`Operation: ${op}, Result: ${result}`);

    } catch (err) {
        console.log(`Error in '${op}': ${err.message}`);
    }
}
