// coffee.js
// Asynchronous Coffee Maker using Promise chaining

function boilWater() {
    return new Promise((resolve, reject) => {
        console.log("Boiling water...");
        setTimeout(() => {
            Math.random() > 0.2 ? resolve("Water boiled") : reject("Failed to boil water");
        }, 1500);
    });
}

function brewCoffee() {
    return new Promise((resolve, reject) => {
        console.log("Brewing coffee...");
        setTimeout(() => {
            Math.random() > 0.2 ? resolve("Coffee brewed") : reject("Failed brewing coffee");
        }, 1500);
    });
}

function pourCoffee() {
    return new Promise((resolve, reject) => {
        console.log("Pouring coffee...");
        setTimeout(() => {
            Math.random() > 0.2 ? resolve("Coffee poured") : reject("Spilled coffee!");
        }, 1500);
    });
}

// Promise chaining
boilWater()
    .then(result => {
        console.log(result);
        return brewCoffee();
    })
    .then(result => {
        console.log(result);
        return pourCoffee();
    })
    .then(result => {
        console.log(result);
        console.log("Coffee ready for the team!");
    })
    .catch(error => {
        console.error("Process failed:", error);
    });
