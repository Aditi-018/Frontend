// Q5: Weather Activity Planner

// Example data
let temperature = 28;   // in °C
let isRaining = false;
let windSpeed = 15;     // in km/h

// Decide activity
let advice;

if (isRaining) {
  advice = "Stay indoors with hot coffee.";
} else if (temperature > 35) {
  advice = "Go swimming.";
} else if (temperature < 15 && windSpeed > 20) {
  advice = "Too cold and windy — stay home.";
} else {
  advice = "Perfect day for a walk.";
}

// Display output
console.log("Temperature:", temperature + "°C");
console.log("Raining:", isRaining);
console.log("Wind Speed:", windSpeed + " km/h");
console.log("Advice:", advice);
