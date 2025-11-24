$(document).ready(function () {

    // 1. Add new post to the bottom
    $("#addPost").click(function () {
        $("#blogPosts").append('<article class="post">New blog post added.</article>');
    });

    // 2. Add featured post to the top
    $("#prependFeatured").click(function () {
        $("#blogPosts").prepend('<article class="post">🔥 FEATURED: Breaking Tech News</article>');
    });

    // 3. Remove last post
    $("#removeLast").click(function () {
        $("#blogPosts .post").last().remove();
    });

    // 4. Add a tag before or after each post
    $("#blogPosts .post").each(function () {
        $(this).before("<span class='tag'>[Tag]</span>");
    });

    // 5. Highlight posts containing specific keyword
    $("#blogPosts .post").each(function () {
        if ($(this).text().toLowerCase().includes("tech")) {
            $(this).css("background", "#ffeeaa");
        }
    });

});
