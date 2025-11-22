// q9_fitness_analytics.js
// Fitness App Analytics

const workoutData = [
    { user: "A", steps: 8000, calories: 300 },
    { user: "B", steps: 12000, calories: 500 },
    { user: "C", steps: 4000, calories: 200 }
];

class FitnessAnalytics {
    constructor(data) {
        if (!data || data.length === 0) {
            throw new Error("Workout dataset cannot be empty");
        }
        this.data = data;
    }

    // Users with steps > 7000
    getActiveUsers() {
        return this.data.filter(entry => entry.steps > 7000);
    }

    // Calculate average calories burned
    getAverageCalories() {
        const total = this.data.reduce((sum, entry) => sum + entry.calories, 0);
        return total / this.data.length;
    }

    // Map into user summary messages
    getUserSummary() {
        return this.data.map(entry => {
            return `${entry.user} burned ${entry.calories} calories and walked ${entry.steps} steps.`;
        });
    }
}

// Testing
try {
    const analytics = new FitnessAnalytics(workoutData);

    console.log("Active Users:", analytics.getActiveUsers());
    console.log("Average Calories:", analytics.getAverageCalories());
    console.log("User Summary:", analytics.getUserSummary());

} catch (error) {
    console.log("Error:", error.message);
}
