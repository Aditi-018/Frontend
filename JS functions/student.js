// Q5 - student.js

// Parent constructor
function Person(name) {
    this.name = name;
}

// Prototype method
Person.prototype.showName = function() {
    console.log(`Name: ${this.name}`);
};

// Child constructor
function Student(name, branch) {
    Person.call(this, name);   // Inherit properties
    this.branch = branch;
}

// Inherit prototype methods
Student.prototype = Object.create(Person.prototype);
Student.prototype.constructor = Student;

// Child method
Student.prototype.showDetails = function() {
    console.log(`Name: ${this.name}, Branch: ${this.branch}`);
};

// Test
const student1 = new Student("Rohit", "Computer Science");

student1.showName();
student1.showDetails();

/*
Output:
Name: Rohit
Name: Rohit, Branch: Computer Science

Prototype chain:
student1 --> Student.prototype --> Person.prototype --> Object.prototype
*/
