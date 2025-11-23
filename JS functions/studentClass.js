// Q9 - studentClass.js

class Person {
    constructor(name) {
        this.name = name;
    }

    showName() {
        console.log(`Name: ${this.name}`);
    }
}

class Student extends Person {
    constructor(name, branch) {
        super(name);        // Calls Person constructor
        this.branch = branch;
    }

    showDetails() {
        console.log(`Name: ${this.name}, Branch: ${this.branch}`);
    }
}

// Test
const s2 = new Student("Rohit", "Mechanical");

s2.showName();
s2.showDetails();
