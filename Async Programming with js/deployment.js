// deployment.js
// Tracking multiple server responses using Promise.all and Promise.race

function serverA() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            Math.random() > 0.2
                ? resolve("Server A deployed")
                : reject("Server A failed");
        }, 2000);
    });
}

function serverB() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            Math.random() > 0.2
                ? resolve("Server B deployed")
                : reject("Server B failed");
        }, 3000);
    });
}

// Track both completion
Promise.all([serverA(), serverB()])
    .then(result => {
        console.log("Deployment completed for all servers");
        console.log(result);
    })
    .catch(err => {
        console.error("Deployment error:", err);
    });

// Track fastest response
Promise.race([serverA(), serverB()])
    .then(result => {
        console.log("Fastest response:", result);
    })
    .catch(err => {
        console.error("Fastest response failed:", err);
    });
