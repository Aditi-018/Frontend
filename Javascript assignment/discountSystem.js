// Q6: Progressive Discount System

// Input total purchase amount
let totalPurchase = 8200; // example value

let discountRate = 0; // in percentage

// Determine discount tier
if (totalPurchase >= 10000) {
  discountRate = 25;
} else if (totalPurchase >= 5000) {
  discountRate = 15;
} else if (totalPurchase >= 2000) {
  discountRate = 5;
} else {
  discountRate = 0;
}

// Calculate discount and final price
let discountAmount = (totalPurchase * discountRate) / 100;
let finalPrice = totalPurchase - discountAmount;

// Round using Math.round()
finalPrice = Math.round(finalPrice);

// Display results
console.log("Original Total: ₹" + totalPurchase);
console.log("Discount Applied: " + discountRate + "%");
console.log("Final Price after Discount: ₹" + finalPrice);
