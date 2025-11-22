class Student {
constructor(name, marks) {
this.name = name;
this.marks = marks;
}


calculateAverage() {
    const total = this.marks.reduce((sum, mark) => sum + mark, 0);
    return total / this.marks.length;
}

getGrade() {
    const avg = this.calculateAverage();
    if (avg >= 90) return "A";
    else if (avg >= 75) return "B";
    else if (avg >= 50) return "C";
    else return "F";
}


}

// Testing 3 students
const s1 = new Student("John", [90, 85, 88]);
const s2 = new Student("Sarah", [72, 78, 70]);
const s3 = new Student("Mark", [45, 50, 40]);

console.log(`${s1.name} → Average: ${s1.calculateAverage()} Grade: ${s1.getGrade()}`);
console.log(`${s2.name} → Average: ${s2.calculateAverage()} Grade: ${s2.getGrade()}`);
console.log(`${s3.name} → Average: ${s3.calculateAverage()} Grade: ${s3.getGrade()}`);
