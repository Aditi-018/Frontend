// Q3 - user.js

// Object with arrow function method
const user = {
    name: "Alice",
    showName: () => {
        console.log(this.name);
    }
};

user.showName();  // undefined

/*
Explanation:
Arrow functions do NOT have their own 'this'.
They use 'this' from their parent scope, which is global here.
So this.name is undefined.
*/

// Fix using normal function
const userFixed = {
    name: "Alice",
    showName: function() {
        console.log(this.name);
    }
};

userFixed.showName();  // Alice
