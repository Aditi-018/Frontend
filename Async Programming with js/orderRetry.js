// orderRetry.js
// Implement retry mechanism: submitOrder fails 50% of the time.
// processOrder tries up to 3 times, logs attempt result, and throws if all fail.

function submitOrder(orderData = {}) {
    // Returns a Promise that has a 50% chance to fail
    return new Promise((resolve, reject) => {
        // Simulate network delay between 200-700 ms for realism
        const delay = 200 + Math.floor(Math.random() * 500);
        setTimeout(() => {
            const success = Math.random() >= 0.5; // 50% chance success
            if (success) {
                resolve({ status: "ok", id: Date.now(), orderData });
            } else {
                reject("Network/Error: submission failed");
            }
        }, delay);
    });
}

async function processOrder(orderData = {}) {
    const maxAttempts = 3;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
            const result = await submitOrder(orderData);
            console.log(`Attempt ${attempt}: Success`, result);
            // If successful, return result
            return result;
        } catch (err) {
            console.log(`Attempt ${attempt}: Failed`, err);
            // If not last attempt, continue loop to retry
            if (attempt === maxAttempts) {
                // Exhausted attempts — throw final error
                throw new Error("Order could not be processed");
            }
        }
    }
}

// Runner with try/catch to handle final failure gracefully
(async () => {
    try {
        const order = { items: ["widget", "gizmo"], total: 42.5 };
        const processed = await processOrder(order);
        console.log("Order processed:", processed);
    } catch (err) {
        console.error("Final result:", err.message);
        // Graceful handling: e.g., notify user, log, or schedule retry later
    }
})();
