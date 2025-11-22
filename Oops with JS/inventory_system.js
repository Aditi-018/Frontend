// q6_inventory_system.js
// E-Commerce Inventory System

const products = [
    { id: 1, name: "Laptop", category: "Electronics", price: 50000, stock: 5 },
    { id: 2, name: "Mouse", category: "Electronics", price: 800, stock: 50 },
    { id: 3, name: "Shoes", category: "Fashion", price: 2000, stock: 3 },
    { id: 4, name: "T-Shirt", category: "Fashion", price: 800, stock: 25 },
    { id: 5, name: "Headphones", category: "Electronics", price: 1500, stock: 2 }
];

// 1. Get products with low stock (stock < 10)
function getLowStockProducts() {
    return products.filter(p => p.stock < 10);
}

// 2. Sort products by price (ascending)
function sortProductsByPrice() {
    return [...products].sort((a, b) => a.price - b.price);
}

// 3. Calculate total inventory value (sum of price * stock)
function calculateTotalInventoryValue() {
    return products.reduce((total, p) => total + (p.price * p.stock), 0);
}

// 4. Group products by category
function groupByCategory() {
    return products.reduce((group, item) => {
        if (!group[item.category]) {
            group[item.category] = [];
        }
        group[item.category].push(item);
        return group;
    }, {});
}

// Testing
console.log("Low Stock Products:", getLowStockProducts());
console.log("Sorted by Price:", sortProductsByPrice());
console.log("Total Inventory Value:", calculateTotalInventoryValue());
console.log("Grouped by Category:", groupByCategory());
