"use strict";

const employees = [
    { name: "Amit", salary: "45000", years: "5" },
    { name: "Sara", salary: "38000", years: "2" },
    { name: "Kiran", salary: "52000", years: "7" }
];

/*
Logic:
1. Convert salary & years to numbers.
2. Bonus: >3 years → 10%, else 5%.
3. try/catch for missing fields or invalid conversion.
*/

for (let emp of employees) {
    try {
        if (!emp.name || !emp.salary || !emp.years) {
            throw new Error("Missing employee property");
        }

        let salary = Number(emp.salary);
        let years = Number(emp.years);

        if (isNaN(salary) || isNaN(years)) {
            throw new Error("Invalid numeric conversion");
        }

        let bonus = years > 3 ? salary * 0.1 : salary * 0.05;

        console.log(`
Employee: ${emp.name}
Salary: ${salary}
Years: ${years}
Bonus: ${bonus}
        `);

    } catch (err) {
        console.log(`Error processing employee ${emp.name}:`, err.message);
    }
}
