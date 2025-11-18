// Employee Class
class Employee {
    constructor(id, name, department, salary) {
        this.id = id;
        this.name = name;
        this.department = department;
        this.salary = salary;
    }

    // Annual salary = monthly salary × 12
    getAnnualSalary() {
        return this.salary * 12;
    }

    // Apply bonus percent to salary
    applyBonus(percent) {
        this.salary += (this.salary * percent) / 100;
    }
}

// Create employees
const employees = [
    new Employee(1, "John", "HR", 30000),
    new Employee(2, "Sara", "IT", 45000),
    new Employee(3, "Mike", "Finance", 40000),
    new Employee(4, "Emma", "Marketing", 35000),
    new Employee(5, "David", "IT", 50000),
];

// Calculate annual salaries
employees.forEach(emp => {
    console.log(`${emp.name} Annual Salary: ₹${emp.getAnnualSalary()}`);
});

// Total payout (using reduce)
const totalPayout = employees.reduce((sum, emp) => sum + emp.getAnnualSalary(), 0);

console.log("Total Company Annual Payout: ₹" + totalPayout);
