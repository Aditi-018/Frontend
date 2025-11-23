// Q7 - multiplier.js

function makeMultiplier(multiplier) {
    return function (num) {
        return num * multiplier;
    };
}

// Usage
const triple = makeMultiplier(3);
console.log(triple(5)); // 15
