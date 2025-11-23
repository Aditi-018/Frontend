// allSettledLoader.js
// Use Promise.allSettled() to load profile, posts, and messages.
// - Randomly reject one of the promises to simulate failure.
// - Print which modules succeeded or failed.
// - Measure total elapsed time.

function loadProfile(shouldReject = false) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (shouldReject) {
                reject("Profile failed to load");
            } else {
                resolve("Profile Loaded");
            }
        }, 2000);
    });
}

function loadPosts(shouldReject = false) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (shouldReject) {
                reject("Posts failed to load");
            } else {
                resolve("Posts Loaded");
            }
        }, 1500);
    });
}

function loadMessages(shouldReject = false) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (shouldReject) {
                reject("Messages failed to load");
            } else {
                resolve("Messages Loaded");
            }
        }, 1000);
    });
}

async function loadAllModules() {
    const startTime = Date.now();

    // Decide randomly which (if any) to reject (simulate one random failure)
    // We'll pick an index 0..3 where 0 means no failure, 1->profile,2->posts,3->messages
    const choice = Math.floor(Math.random() * 4); // 0..3
    const rejectProfile = (choice === 1);
    const rejectPosts = (choice === 2);
    const rejectMessages = (choice === 3);

    console.log("Starting module loads (allSettled)...");
    const results = await Promise.allSettled([
        loadProfile(rejectProfile),
        loadPosts(rejectPosts),
        loadMessages(rejectMessages)
    ]);

    const endTime = Date.now();
    const elapsedMs = endTime - startTime;

    // Map results to module names for clarity
    const moduleNames = ["Profile", "Posts", "Messages"];

    results.forEach((res, idx) => {
        if (res.status === "fulfilled") {
            console.log(`${moduleNames[idx]}: SUCCESS -> ${res.value}`);
        } else {
            console.log(`${moduleNames[idx]}: FAILED -> ${res.reason}`);
        }
    });

    console.log(`Total time taken: ${elapsedMs} ms`);
}

// Run it
loadAllModules();
