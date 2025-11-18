class Cart {
    constructor() {
        this.items = [];
        this.discount = 0;
    }

    addItem(name, price, quantity) {
        this.items.push({ name, price, quantity });
    }

    getTotal() {
        const total = this.items.reduce((sum, item) => {
            return sum + item.price * item.quantity;
        }, 0);

        return total - (total * this.discount) / 100;
    }

    applyCoupon(code) {
        // Valid formats: SAVE20, DISC10
        const regex = /^(SAVE|DISC)\d{2}$/;

        if (!regex.test(code)) {
            alert("Invalid coupon format!");
            return;
        }

        this.discount = parseInt(code.match(/\d+/)[0]);
        alert(`Coupon Applied: ${this.discount}% OFF`);
    }
}

const cart = new Cart();

function addItem() {
    const name = document.getElementById("itemName").value;
    const price = parseFloat(document.getElementById("itemPrice").value);
    const qty = parseInt(document.getElementById("itemQty").value);

    cart.addItem(name, price, qty);
    updateTotal();
}

function applyCoupon() {
    const code = document.getElementById("coupon").value.trim();
    cart.applyCoupon(code);
    updateTotal();
}

function updateTotal() {
    document.getElementById("total").textContent = "Total: ₹" + cart.getTotal();
}
