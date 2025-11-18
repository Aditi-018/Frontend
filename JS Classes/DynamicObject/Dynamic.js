let user = {
    name: "John",
    email: "john@mail.com",
    age: 21
};

document.getElementById("updateForm").addEventListener("submit", function(e) {
    e.preventDefault();

    // Update object in real time
    user.name = document.getElementById("name").value;
    user.email = document.getElementById("email").value;
    user.age = document.getElementById("age").value;

    displayUser();
});

function displayUser() {
    document.getElementById("userOutput").innerHTML = `
        <p>Name: ${user.name}</p>
        <p>Email: ${user.email}</p>
        <p>Age: ${user.age}</p>
    `;
}

// Show initial values
displayUser();
