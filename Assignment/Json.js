"use strict";

const rawData = [
    '{"user":"Alex","age":25}',
    '{"id":2}',
    '{invalid}',
    '{"user":"Mina","age":"22"}'
];

const clean = [];
const errors = [];

/*
Goals:
1. Parse JSON inside try...catch
2. Detect invalid JSON and missing keys
3. Convert age to number
4. Reject users under 18
*/

for (let i = 0; i < rawData.length; i++) {
    const line = rawData[i];

    try {
        const obj = JSON.parse(line);

        if (!obj.user || !obj.age) {
            throw new Error("Missing required keys");
        }

        let ageNum = Number(obj.age);
        if (isNaN(ageNum)) throw new Error("Invalid age format");

        if (ageNum < 18) throw new Error("User under 18");

        clean.push({ user: obj.user, age: ageNum });

    } catch (err) {
        errors.push({ line: i + 1, raw: line, error: err.message });
    }
}

console.log("=== VALID ENTRIES ===");
console.log(clean);

console.log("\n=== ERRORS ===");
console.log(errors);
