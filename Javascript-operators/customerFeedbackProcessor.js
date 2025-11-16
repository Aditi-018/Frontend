// Feedback text
let feedback = "Great product! Fast delivery and amazing sound quality!";

// Count words
let words = feedback.split(" ").length;

// Check negativity
let hasNegative = feedback.toLowerCase().includes("bad") ||
                  feedback.toLowerCase().includes("poor");

// Output results
console.log("Word Count:", words);

if (!hasNegative) {
    console.log("Positive Feedback");
} else {
    console.log("Needs Improvement");
}
