// eventLoopDebug.js
// Predict & confirm microtask (Promise) vs macrotask (setTimeout) ordering.

// Prediction (write BEFORE running):
// 1) "Script start"         <- synchronous
// 2) "Script end"           <- synchronous
// 3) "Promise callback"     <- microtask queue runs after current stack, before macrotasks
// 4) "Timeout callback"     <- macrotask runs after microtasks
//
// So expected final order:
// Script start
// Script end
// Promise callback
// Timeout callback

console.log("Script start");

setTimeout(() => console.log("Timeout callback"), 0);

Promise.resolve().then(() => console.log("Promise callback"));

console.log("Script end");

/*
Explanation:
- Synchronous code runs first (the two console.log calls).
- When the call stack is empty, JS processes microtasks queue (Promise callbacks).
- After microtasks are drained, it processes macrotasks (like setTimeout callbacks).
Therefore Promises run before setTimeout even when both scheduled with 0ms.

If you run this file, the actual output will match the prediction above.
*/
