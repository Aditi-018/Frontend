"use strict";

const transactions = [
    { id: 1, amount: 2000 },
    { id: 2, amount: -500 },
    { id: 3 },
    null
];

const valid = [];
const invalid = [];

/*
Errors to catch:
- Negative amount
- Missing amount or id
- Null entry
*/

for (let tx of transactions) {
    try {
        if (tx === null) throw new Error("Null transaction");

        if (!tx.id || tx.amount === undefined)
            throw new Error("Missing id or amount");

        if (tx.amount < 0)
            throw new Error("Negative amount");

        valid.push(tx);
        console.log("Valid transaction:", tx);

    } catch (err) {
        invalid.push({ tx, error: err.message });
        console.log("Invalid transaction:", err.message);
    }
}

console.log("\nFinal Report:");
console.log("Valid:", valid.length, valid);
console.log("Invalid:", invalid.length, invalid);
