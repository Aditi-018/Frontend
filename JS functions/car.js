// Q4 - car.js

function Car(brand, model) {
    this.brand = brand;
    this.model = model;
}

// Prototype method shared by all Car objects
Car.prototype.getDetails = function () {
    console.log(`Brand: ${this.brand}, Model: ${this.model}`);
};

// Create objects
const car1 = new Car("Toyota", "Camry");
const car2 = new Car("Honda", "Civic");

// Call methods
car1.getDetails();
car2.getDetails();

/*
Output:
Brand: Toyota, Model: Camry
Brand: Honda, Model: Civic

Demonstrates prototype sharing:
only ONE copy of getDetails exists.
*/
