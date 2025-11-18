const textArea = document.getElementById("textArea");
const counter = document.getElementById("counter");
const resetBtn = document.getElementById("resetBtn");

textArea.addEventListener("keydown", (e) => {
    const remaining = 100 - textArea.value.length;

    if (remaining <= 0 && e.key.length === 1) {
        e.preventDefault();  // block typing
    }
});

textArea.addEventListener("input", () => {
    let remaining = 100 - textArea.value.length;
    counter.textContent = `${remaining} characters left`;

    counter.style.color =
        remaining <= 0 ? "red" :
        remaining <= 20 ? "orange" :
        "black";
});

// Reset button
resetBtn.addEventListener("click", () => {
    textArea.value = "";
    counter.textContent = "100 characters left";
    counter.style.color = "black";
});
