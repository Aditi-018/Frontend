document.getElementById("ticketForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const seats = parseInt(document.getElementById("seats").value);

    if (!/^[A-Za-z ]+$/.test(name)) return alert("Invalid name!");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return alert("Invalid email!");
    if (!(seats >= 1 && seats <= 10)) return alert("Seats must be between 1 and 10.");

    const booking = { name, email, seats };

    document.getElementById("ticketDetails").innerHTML =
        `<h3>Booking Confirmed</h3>
         <p>Name: ${booking.name}</p>
         <p>Email: ${booking.email}</p>
         <p>Seats Booked: ${booking.seats}</p>`;
});
