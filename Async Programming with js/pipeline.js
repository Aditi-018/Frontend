// pipeline.js
// Demonstrating callback hell vs async/await

// ------------------ CALLBACK HELL VERSION ------------------

function design(cb) {
    setTimeout(() => {
        console.log("Design complete");
        cb();
    }, 1000);
}

function build(cb) {
    setTimeout(() => {
        console.log("Build complete");
        cb();
    }, 1000);
}

function test(cb) {
    setTimeout(() => {
        console.log("Testing complete");
        cb();
    }, 1000);
}

function deploy(cb) {
    setTimeout(() => {
        console.log("Deployment complete");
        cb();
    }, 1000);
}

function celebrate(cb) {
    setTimeout(() => {
        console.log("🎉 Release celebration!");
        cb();
    }, 1000);
}

// Callback Hell Execution
design(() => {
    build(() => {
        test(() => {
            deploy(() => {
                celebrate(() => {
                    console.log("Pipeline done (Callback Hell)!");
                });
            });
        });
    });
});

// ------------------ ASYNC / AWAIT VERSION ------------------

function stage(msg) {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log(msg);
            resolve();
        }, 1000);
    });
}

async function runPipeline() {
    await stage("Design complete");
    await stage("Build complete");
    await stage("Testing complete");
    await stage("Deployment complete");
    await stage("🎉 Release celebration!");

    console.log("Pipeline completed (Async/Await)!");
}

runPipeline();

/*
Why async/await improves readability?

✔ It avoids deep nested callbacks.
✔ Code looks top-to-bottom, like synchronous logic.
✔ Easier to manage error handling using try/catch.
✔ Much cleaner and more maintainable.
*/
