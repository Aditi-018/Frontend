const productInput = document.getElementById("productInput");
const addBtn = document.getElementById("addBtn");
const productList = document.getElementById("productList");

let editingElement = null;

// Add new product
addBtn.addEventListener("click", () => {
    if (productInput.value.trim() === "") return;

    const li = document.createElement("li");
    li.innerHTML = `
        <span class="text">${productInput.value}</span>
        <button class="edit">Edit</button>
        <button class="delete">Delete</button>
    `;
    productList.appendChild(li);

    productInput.value = "";
});

// Event delegation for Edit & Delete
productList.addEventListener("click", (e) => {
    const li = e.target.closest("li");

    if (e.target.classList.contains("delete")) {
        li.remove();
    }

    if (e.target.classList.contains("edit")) {
        startEditing(li);
    }
});

function startEditing(li) {
    const span = li.querySelector(".text");

    if (editingElement !== null) saveEditing();

    editingElement = li;

    const input = document.createElement("input");
    input.type = "text";
    input.value = span.textContent;

    li.insertBefore(input, span);
    span.style.display = "none";
    input.focus();
}

// Auto-save on click outside
document.addEventListener("click", (e) => {
    if (editingElement && !editingElement.contains(e.target)) {
        saveEditing();
    }
});

function saveEditing() {
    const input = editingElement.querySelector("input");
    const span = editingElement.querySelector(".text");

    if (input) {
        span.textContent = input.value;
        span.style.display = "inline";
        input.remove();
    }

    editingElement = null;
}
