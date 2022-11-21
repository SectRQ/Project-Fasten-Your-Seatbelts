document.addEventListener("DOMContentLoaded", function () {
    //Add the header to the page
    FYSCloud.Utils.fetchAndParseHtml("_header.html")
        .then(function (data) {
            const firstElement = data[0];

            checkLoggedIn(firstElement);

            document.body.insertBefore(firstElement, document.body.firstChild);
        });

    //Add the footer to the page
    FYSCloud.Utils.fetchAndParseHtml("_footer.html")
        .then(function (data) {
            const firstElement = data[0];

            checkLoggedIn(firstElement);

            document.body.appendChild(firstElement);
        });
});

//NOTE: Global function so other JavaScript files can use this as well
function checkLoggedIn(element) {
    if (FYSCloud.Session.get("loggedin")) {
        element.querySelectorAll(".js-loggedin-show").forEach(e => e.style.display = "block");
        element.querySelectorAll(".js-loggedin-hide").forEach(e => e.style.display = "none");
    } else {
        element.querySelectorAll(".js-loggedin-show").forEach(e => e.style.display = "none");
        element.querySelectorAll(".js-loggedin-hide").forEach(e => e.style.display = "block");
    }
}
