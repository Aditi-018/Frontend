$(document).ready(function () {

    // Hide answers by default
    $(".answer").hide();

    // 1. Click question → toggle answer visibility
    $(".question").click(function () {
        $(this).next(".answer").toggle();
    });

    // 2. Hover → change color
    $(".question").hover(function () {
        $(this).css("color", "blue");
    }, function () {
        $(this).css("color", "black");
    });

    // 3. Double-click → collapse all
    $(".question").dblclick(function () {
        $(".answer").slideUp();
    });

    // 4. Focus on input → highlight parent
    $("input").focus(function () {
        $(this).closest(".qa").css("background", "#fff3b0");
    });

    // 5. Blur → reset
    $("input").blur(function () {
        $(this).closest(".qa").css("background", "white");
    });
});
