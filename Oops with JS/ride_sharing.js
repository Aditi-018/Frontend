// q5_ride_sharing.js
// Ride-Sharing Application (Classes + Error Handling)

class User {
    constructor(name, rating) {
        this.name = name;
        this.rating = rating;
    }
}

class Driver extends User {
    constructor(name, rating, vehicle) {
        super(name, rating);
        this.vehicle = vehicle;
    }
}

class Trip {
    constructor(fromLocation, toLocation, distance) {
        this.fromLocation = fromLocation;
        this.toLocation = toLocation;
        this.distance = distance;
    }

    calculateFare() {
        if (this.distance === undefined || this.distance < 0) {
            throw new Error("Invalid trip distance");
        }

        return this.distance * 12; // Fare = ₹12 per km
    }
}

// Creating objects
const driver1 = new Driver("Mike", 4.9, "Toyota Innova");
const trip1 = new Trip("Delhi", "Gurgaon", 18);

try {
    console.log(`Fare: ₹${trip1.calculateFare()}`);
} catch (error) {
    console.log("Trip Error:", error.message);
}

// Testing invalid distance
const trip2 = new Trip("Noida", "Faridabad", -5);

try {
    console.log(`Fare: ₹${trip2.calculateFare()}`);
} catch (error) {
    console.log("Trip Error:", error.message);
}
