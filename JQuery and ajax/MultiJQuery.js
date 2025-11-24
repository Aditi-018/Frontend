// Version 1 handles carousel slider
jq1(document).ready(function () {

    setInterval(function () {
        jq1("#carousel").fadeToggle();
    }, 2000);

    // Highlight active widget
    jq1("#widget1").css("border", "2px solid blue");
});

// Version 2 handles popups and tooltips
jq2(document).ready(function () {

    // Modal popup simulation
    jq2("#notifications").click(function () {
        alert("You have new notifications!");
    });

    // Tooltip
    jq2("#tooltip").hover(function () {
        jq2(this).append("<span class='tip'> Tooltip text </span>");
    }, function () {
        jq2(this).find(".tip").remove();
    });

});
