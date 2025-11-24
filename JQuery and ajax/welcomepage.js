$(document).ready(function () {

    // 1. Display greeting based on time of day
    let hour = new Date().getHours();
    let greetingText = hour < 12 ? "Good Morning!" :
                       hour < 18 ? "Good Afternoon!" : "Good Evening!";
    $("#greeting").text(greetingText);

    // 2. Change greeting text on button click
    $("#changeGreeting").click(function () {
        $("#greeting").text("Believe in yourself and keep pushing forward!");
    });

    // 3. Toggle visibility of welcome message
    $("#toggleMessage").click(function () {
        $("#welcomeMsg").toggle();
    });

    // 4. Show alert when greeting is clicked
    $("#greeting").click(function () {
        alert("Greeting clicked!");
    });
});
