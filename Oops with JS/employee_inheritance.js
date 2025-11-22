// q4_employee_inheritance.js
// Q4. Employee and Manager Inheritance + Runtime Polymorphism

class Employee {
    constructor(name, department) {
        this.name = name;
        this.department = department;
    }

    work() {
        console.log(`${this.name} works in the ${this.department} department.`);
    }
}

class Manager extends Employee {
    work() {
        console.log(`${this.name} manages the ${this.department} department.`);
    }
}

// Creating objects
const emp1 = new Employee("John", "HR");
const mgr1 = new Manager("Sarah", "Finance");

// Runtime polymorphism
emp1.work();  // calls Employee work()
mgr1.work();  // calls overridden Manager work()
