$(document).ready(function () {

    // Hide details initially
    $(".details").hide();

    // 1. Click to highlight product
    $(".product").click(function () {

        // Check if product is out of stock
        if ($(this).data("stock") === "out") {
            alert("This product is out of stock!");
        }

        $(".product").removeClass("active");
        $(this).addClass("active");
    });

    // 2. Hover to show/hide additional details
    $(".product").hover(
        function () {
            $(this).find(".details").show();
        },
        function () {
            $(this).find(".details").hide();
        }
    );

    // 3. Clicking favorite toggles selected class
    $(".fav").click(function (e) {
        e.stopPropagation();
        $(this).toggleClass("selected");
    });

    // 4. Attribute selector → Apply style to discounted products
    $("[data-discount]").css("border", "2px dashed orange");
});
