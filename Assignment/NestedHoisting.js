"use strict";

/*
PREDICTION:
1st console.log(count) → undefined (var is hoisted)
Inside inner():
    console.log(count) → undefined (inner has its own var count)
*/

function outer() {
    console.log(count);  // undefined (hoisted)
    var count = 5;

    function inner() {
        console.log(count); // undefined (different count)
        var count = 10;
    }

    inner();
}

outer();

/*
Hoisting Explanation:
outer:
- var count hoisted → undefined
inner:
- another var count hoisted → undefined
=> Two separate memory environments
*/

console.log("\n=== Arrow Function Version ===");

function outer2() {
    console.log(count); 
    var count = 5;

    const inner = () => {
        // Arrow function does NOT create a new `count`
        // It uses outer's count (closure)
        console.log(count); // prints 5
    };

    inner();
}

outer2();
