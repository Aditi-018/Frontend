// Product Class
class Product {
    constructor(id, name, price, category) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.category = category;
    }

    // Apply discount percentage (e.g. 10 means 10%)
    applyDiscount(discountPercent) {
        this.price = this.price - (this.price * (discountPercent / 100));
    }

    // Display product details
    getDetails() {
        return `ID: ${this.id}, Name: ${this.name}, Price: ₹${this.price}, Category: ${this.category}`;
    }
}

// Create multiple products
const products = [
    new Product(1, "Laptop", 55000, "Electronics"),
    new Product(2, "Shoes", 1500, "Fashion"),
    new Product(3, "Keyboard", 800, "Electronics"),
    new Product(4, "Watch", 2500, "Accessories")
];

// Apply discount to all products
products.forEach(p => p.applyDiscount(10));

// Filter products with price > 1000
const expensiveProducts = products.filter(p => p.price > 1000);

// Display in console
console.log("Products priced above 1000:");
expensiveProducts.forEach(p => console.log(p.getDetails()));
