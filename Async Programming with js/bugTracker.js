// bugTracker.js
// Converting callback-based bug tracker into Promise version

function getBugs() {
    return new Promise((resolve, reject) => {
        console.log("Fetching bugs...");
        setTimeout(() => {
            const apiSuccess = Math.random() > 0.2; // random failure simulation

            if (apiSuccess) {
                resolve(["UI glitch", "API timeout", "Login failure"]);
            } else {
                reject("Bug API failed to respond");
            }
        }, 1000);
    });
}

// Using the Promise-based function
getBugs()
    .then(bugs => {
        console.log("Bug List:");
        console.table(bugs);
    })
    .catch(err => {
        console.error("Error:", err);
    });
