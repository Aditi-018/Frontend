class FormBuilder {
    constructor(fields) {
        this.fields = fields;
    }

    renderForm() {
        const container = document.getElementById("formContainer");
        container.innerHTML = "";

        this.fields.forEach(field => {
            container.innerHTML += `
                <label>${field.label}</label><br>
                <input type="${field.type}" id="${field.label.toLowerCase()}"><br><br>
            `;
        });
    }

    getFormData() {
        const data = {};
        this.fields.forEach(field => {
            const id = field.label.toLowerCase();
            data[id] = document.getElementById(id).value;
        });
        return data;
    }
}

// Example usage:
const formFields = [
    { type: 'text', label: 'Username' },
    { type: 'email', label: 'Email' },
    { type: 'password', label: 'Password' }
];

const form = new FormBuilder(formFields);
form.renderForm();

document.getElementById("submitBtn").addEventListener("click", () => {
    console.log("Form Data:", form.getFormData());
});
