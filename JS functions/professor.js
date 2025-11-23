// Q6 - professor.js

// Parent constructor
function Person(name) {
    this.name = name;
}
Person.prototype.showName = function () {
    console.log(`Name: ${this.name}`);
};

// Child 1
function Faculty(name, department) {
    Person.call(this, name);  // Inherit Person properties
    this.department = department;
}
Faculty.prototype = Object.create(Person.prototype);
Faculty.prototype.constructor = Faculty;

Faculty.prototype.showDepartment = function () {
    console.log(`Department: ${this.department}`);
};

// Child 2
function Professor(name, department, subject) {
    Faculty.call(this, name, department); // Inherit Faculty and Person
    this.subject = subject;
}
Professor.prototype = Object.create(Faculty.prototype);
Professor.prototype.constructor = Professor;

Professor.prototype.showSubject = function () {
    console.log(`Subject: ${this.subject}`);
};

// Test
const prof1 = new Professor("Dr. Sharma", "Engineering", "Computer Networks");

prof1.showName();        // From Person
prof1.showDepartment();  // From Faculty
prof1.showSubject();     // From Professor

/*
Prototype chain:
prof1 → Professor.prototype → Faculty.prototype → Person.prototype → Object.prototype
*/
