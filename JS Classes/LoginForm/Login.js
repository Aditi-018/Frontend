document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    const userError = document.getElementById("userError");
    const passError = document.getElementById("passError");
    const result = document.getElementById("result");

    let valid = true;

    // Username: minimum 5 characters
    if (!/^.{5,}$/.test(username)) {
        userError.textContent = "Username must be at least 5 characters.";
        valid = false;
    } else {
        userError.textContent = "";
    }

    // Password: at least 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char
    const passRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[\W_]).{8,}$/;

    if (!passRegex.test(password)) {
        passError.textContent = "Password must contain uppercase, lowercase, number & special character (8+ chars).";
        valid = false;
    } else {
        passError.textContent = "";
    }

    // Final Output
    if (valid) {
        result.textContent = "Login Successful!";
        result.style.color = "green";
    } else {
        result.textContent = "";
    }
});
