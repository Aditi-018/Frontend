"use strict";

/*
Error Reason:
Strict mode forbids creating variables without declaring them.
`greeting = "Welcome"` becomes a reference error.
*/

function showMessage() {
    let greeting = "Welcome"; // FIXED by adding let
    console.log(greeting);
}

showMessage();

/*
Explanation:
Originally, greeting was treated as an implicit global → NOT allowed in strict mode.
Declaring with let fixes scope issues.
*/
