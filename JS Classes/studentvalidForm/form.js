const form = document.getElementById("studentForm");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    validate("name", /^[A-Za-z ]+$/, "Name must contain alphabets only");
    validate("email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Invalid email format");
    validate("phone", /^\d{10}$/, "Phone must be 10 digits");
    validate("password", /^(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).+$/, "Password must contain 1 uppercase, 1 number, 1 special character");
});

function validate(id, regex, errorMsg) {
    const input = document.getElementById(id);
    const error = document.getElementById(id + "Error");

    if (!regex.test(input.value)) {
        input.style.border = "2px solid red";
        error.textContent = errorMsg;
    } else {
        input.style.border = "2px solid green";
        error.textContent = "";
    }
}
