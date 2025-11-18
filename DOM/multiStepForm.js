function show(step) {
    document.querySelectorAll(".step").forEach(s => s.style.display = "none");
    document.getElementById(step).style.display = "block";
}

document.getElementById("next1").onclick = () => {
    const name = document.getElementById("name").value.trim();
    if (name === "") return alert("Enter name!");
    show("step2");
};

document.getElementById("back2").onclick = () => show("step1");
document.getElementById("back3").onclick = () => show("step2");

document.getElementById("next2").onclick = () => {
    const email = document.getElementById("email").value.trim();
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(email)) return alert("Invalid email!");
    show("step3");
};

document.getElementById("finish").onclick = () => {
    const pass = document.getElementById("password").value;
    if (pass.length < 6) return alert("Password too short!");

    document.getElementById("summary").innerHTML = `
        <h3>Summary</h3>
        <p>Name: ${document.getElementById("name").value}</p>
        <p>Email: ${document.getElementById("email").value}</p>
    `;
    document.getElementById("summary").style.display = "block";
};
