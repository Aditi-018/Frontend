// Cart data
const cart = [
    { item: "Laptop", category: "electronics", price: 45000 },
    { item: "Shoes", category: "fashion", price: 2500 },
    { item: "Book", category: "education", price: 600 }
];

let finalTotal = 0;

// Apply category-based discounts
for (let product of cart) {
    let price = product.price;

    if (product.category === "electronics") {
        price -= price * 0.10; // 10% discount
    } else if (product.category === "fashion") {
        price -= price * 0.05; // 5% discount
    }

    product.discountedPrice = price; // store result
}

// Calculate total
finalTotal = cart.reduce((sum, p) => sum + p.discountedPrice, 0);

// Extra 5% discount if total > 50000
if (finalTotal > 50000) {
    finalTotal -= finalTotal * 0.05;
}

console.log("Cart After Discounts:", cart);
console.log("Final Total:", finalTotal);
