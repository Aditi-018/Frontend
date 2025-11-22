// q2_food_order.js
// Q2. Online Food Ordering (map + reduce + error handling)

const menu = {
    burger: 120,
    pizza: 250,
    fries: 60,
    coke: 40
};

function calculateBill(orderItems) {
    try {
        // map → convert ordered items to prices
        const prices = orderItems.map(item => {
            if (!menu[item]) {
                throw new Error(`Item "${item}" is not available in the menu`);
            }
            return menu[item];
        });

        // reduce → calculate total
        const total = prices.reduce((sum, price) => sum + price, 0);

        console.log(`Your total bill is Rs. ${total}`);
    } catch (error) {
        console.log("Order Error:", error.message);
    }
}

// Test
console.log("--- Valid Order ---");
calculateBill(["burger", "pizza"]);

console.log("\n--- Invalid Order ---");
calculateBill(["fries", "pasta"]);  // pasta does not exist
