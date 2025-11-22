// q3_product_discount.js
// Q3. Product Discount System (Constructor + Prototype)

function Product(name, price) {
    this.name = name;
    this.price = price;
}

// Prototype method to apply discount
Product.prototype.applyDiscount = function(percent) {
    return this.price - (this.price * percent / 100);
};

// Creating products
const p1 = new Product("Laptop", 50000);
const p2 = new Product("Mobile", 20000);
const p3 = new Product("Headphones", 3000);

// Applying discounts
console.log("Laptop new price:", p1.applyDiscount(10));
console.log("Mobile new price:", p2.applyDiscount(15));
console.log("Headphones new price:", p3.applyDiscount(20));

/*
How abstraction helps:
The user only needs to call applyDiscount(percent)
and does not need to know how the discount is calculated internally.
*/
