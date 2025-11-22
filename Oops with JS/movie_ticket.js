// q8_movie_ticket.js
// Movie Ticket Booking System

class MovieTicket {
    constructor(movieName, seatNo, price) {
        this.movieName = movieName;
        this.seatNo = seatNo;
        this.price = price;
    }
}

// Add method to prototype
MovieTicket.prototype.printTicket = function() {
    console.log(`Movie: ${this.movieName}, Seat: ${this.seatNo}, Price: ₹${this.price}`);
};

class OnlineTicket extends MovieTicket {
    constructor(movieName, seatNo, price, convenienceFee) {
        super(movieName, seatNo, price);
        this.convenienceFee = convenienceFee;
    }

    getTotalAmount() {
        return this.price + this.convenienceFee;
    }
}

// Testing
const ticket1 = new OnlineTicket("Avatar 2", "C12", 300, 50);

// Calling prototype method (inherited)
ticket1.printTicket();

console.log("Total Ticket Amount:", ticket1.getTotalAmount());
