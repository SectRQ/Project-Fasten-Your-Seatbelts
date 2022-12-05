document.addEventListener("DOMContentLoaded", function () {
    //Add the header to the page
    FYSCloud.Utils.fetchAndParseHtml("_header.html")
        .then(function (data) {
            let path = window.location.pathname;
            let page = path.split("/").pop();

            if (page !== "admin.html") {
                const firstElement = data[0];

                checkLoggedIn(firstElement);

                document.body.insertBefore(firstElement, document.body.firstChild);

                let index;
                if (page === "index.html") {
                    index = document.querySelector(".index");
                    index.classList.add("selected");
                } else if (page === "travelers.html") {
                    index = document.querySelector(".travelers");
                    index.classList.add("selected");
                } else if (page === "about_us.html") {
                    index = document.querySelector(".about_us");
                    index.classList.add("selected");
                } else if (page === "contact.html") {
                    index = document.querySelector(".contact");
                    index.classList.add("selected");
                } else if (page === "profile.html") {
                    index = document.querySelector(".profile");
                    index.classList.add("selected");
                }
            }
        });

    //Add the footer to the page
    FYSCloud.Utils.fetchAndParseHtml("_footer.html")
        .then(function (data) {
            let path = window.location.pathname;
            let page = path.split("/").pop();

            if (page !== "admin.html") {
                const firstElement = data[0];

                checkLoggedIn(firstElement);

                document.body.appendChild(firstElement);
            }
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
