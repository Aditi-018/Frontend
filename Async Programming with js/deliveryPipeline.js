// deliveryPipeline.js
// Async delivery pipeline: takeOrder -> prepare -> pack -> dispatch -> deliver
// - Each step returns a Promise with random 1-2s delay and random success/failure.
// - runPipeline() uses async/await and try/catch to run steps sequentially.
// - Logs detailed steps and prints "Pipeline failed!" if any step fails.

// Helper to create a step with random delay and optional random failure
function randomDelay(minMs = 1000, maxMs = 2000) {
    return minMs + Math.floor(Math.random() * (maxMs - minMs + 1));
}

function createStepFunction(stepName, failureRate = 0.2) {
    // failureRate is the probability that this step fails (0..1)
    return function (payload = {}) {
        return new Promise((resolve, reject) => {
            const delay = randomDelay();
            setTimeout(() => {
                const succeed = Math.random() > failureRate;
                if (succeed) {
                    resolve({ step: stepName, payload, timestamp: Date.now() });
                } else {
                    reject(new Error(`${stepName} failed`));
                }
            }, delay);
        });
    };
}

// Define each step with a reasonable failure chance (e.g., 20%)
const takeOrder = createStepFunction("Step 1: Order taken", 0.1);
const prepare = createStepFunction("Step 2: Food prepared", 0.15);
const pack = createStepFunction("Step 3: Package ready", 0.05);
const dispatch = createStepFunction("Step 4: Out for delivery", 0.12);
const deliver = createStepFunction("Delivery completed!", 0.08);

async function runPipeline(order = { items: ["burger", "fries"] }) {
    console.log("Start Pipeline");

    try {
        // Each await is a microtask created by the async function,
        // but the steps themselves are asynchronous (timers) and complete later.
        const orderResult = await takeOrder(order);
        console.log(orderResult.step);

        const prepared = await prepare(orderResult.payload);
        console.log(prepared.step);

        const packaged = await pack(prepared.payload);
        console.log(packaged.step);

        const outForDelivery = await dispatch(packaged.payload);
        console.log(outForDelivery.step);

        const delivered = await deliver(outForDelivery.payload);
        console.log("Delivery completed!");

        // Pipeline succeeded; you can return final result
        return delivered;
    } catch (err) {
        // If any step fails, catch here and log failure
        console.error("Pipeline failed!", err.message);
        // Optionally rethrow or return a failure indicator; here we return null
        return null;
    }
}

// Kick off the pipeline
runPipeline();

/*
Detailed async behavior & event loop comments:

1) runPipeline() is an async function. Each `await` pauses the function's execution
   until the awaited Promise settles. While paused, the JS event loop continues running
   other tasks — timers, IO, microtasks, etc.

2) Each step uses setTimeout to simulate delay. setTimeout callbacks are macrotasks.
   When the timer completes, its callback resolves or rejects the Promise for that step.

3) When a Promise resolves, the continuation after `await` is queued as a microtask.
   Microtasks run immediately after the current call stack completes and before the
   next macrotask. This ensures timely progression of the async function once a step
   completes.

4) If a step fails (Promise rejects), the `await` throws inside runPipeline, jumping
   to the catch block. We log "Pipeline failed!" and include the error message.

5) This sequential `await` pattern ensures strict ordering (takeOrder -> prepare -> ...).
   If you'd like parallelism for independent steps, you'd use Promise.all or similar.

*/
