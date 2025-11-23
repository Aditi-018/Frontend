// eventLoop.js
// Demonstrating microtask vs macrotask execution order

console.log("Start");

// Macrotask: setTimeout
setTimeout(() => {
    console.log("setTimeout callback (macrotask)");
}, 0);

// Microtask: Promise
Promise.resolve().then(() => {
    console.log("Promise.then callback (microtask)");
});

console.log("Synchronous log");

console.log("End");

/*
Explanation:
✔ JavaScript executes synchronous code first.
✔ After that, microtasks (like Promise.then()) are prioritized.
✔ Finally, macrotasks (like setTimeout()) run.
So the output order will be:

Start
Synchronous log
End
Promise.then callback (microtask)
setTimeout callback (macrotask)
*/
