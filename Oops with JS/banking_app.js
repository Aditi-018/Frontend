// q7_banking_app.js
// Banking Application with private balance field

class BankAccount {
    #balance;  // private

    constructor(initialBalance = 0) {
        this.#balance = initialBalance;
    }

    deposit(amount) {
        if (amount <= 0) {
            throw new Error("Deposit amount must be positive");
        }
        this.#balance += amount;
        console.log(`Deposited: ${amount}`);
    }

    withdraw(amount) {
        if (amount > this.#balance) {
            throw new Error("Insufficient balance");
        }
        this.#balance -= amount;
        console.log(`Withdrawn: ${amount}`);
    }

    getBalance() {
        return this.#balance;
    }
}

// Testing
const account = new BankAccount(1000);

try {
    account.deposit(500);
    console.log("Current Balance:", account.getBalance());
} catch (error) {
    console.log("Error:", error.message);
}

try {
    account.withdraw(300);
    console.log("Current Balance:", account.getBalance());
} catch (error) {
    console.log("Error:", error.message);
}

try {
    account.withdraw(2000); // should throw error
} catch (error) {
    console.log("Error:", error.message);
}
