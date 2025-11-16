// Counter variable
let count = 0;

// Increment function
function increment() {
    count++;
    console.log("Incremented Count:", count);

    // Nested function showing scope
    function nestedLog() {
        console.log("Nested Log Count:", count);
    }
    nestedLog();
}

// Decrement function
function decrement() {
    count--;
    console.log("Decremented Count:", count);

    function nestedLog() {
        console.log("Nested Log Count:", count);
    }
    nestedLog();
}

// Simulated clicks
increment();  
increment();
decrement();
increment();

