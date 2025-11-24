$(document).ready(function () {

    let banners = $(".banner");
    let current = 0;

    // 1. Hide banners
    $("#hideBtn").click(function () {
        banners.hide();
    });

    // 2. Show banners
    $("#showBtn").click(function () {
        banners.show();
    });

    // 3. Slide toggle
    $("#slideBtn").click(function () {
        banners.slideToggle();
    });

    // 4. Fade toggle
    $("#fadeBtn").click(function () {
        banners.fadeToggle();
    });

    // 5. Auto rotate banners
    banners.hide().eq(0).show();

    setInterval(function () {
        banners.eq(current).fadeOut(function () {
            current = (current + 1) % banners.length;
            banners.eq(current).fadeIn();
        });
    }, 5000);
});
