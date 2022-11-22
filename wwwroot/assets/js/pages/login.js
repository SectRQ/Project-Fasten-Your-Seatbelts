
    const passwordField = document.querySelector("#placeHolerPassword");
    const eyeIcon = document.querySelector("#eye");

    eyeIcon.addEventListener("click", function () {
        this.classList.toggle("bi-eye");
        const type = passwordField.getAttribute("type") === "password" ? "text" : "password";
        passwordField.setAttribute("type", type);
    });

    function on() {
        document.getElementById("overlay").style.display = "block";
    }

    function off() {
        document.getElementById("overlay").style.display = "none";
    }


    // naar index pagina gaan als je klikt op aanmelden.
    document.getElementById("aanmelden").addEventListener("click", function () {
        FYSCloud.Session.set("loggedin", true);
        FYSCloud.URL.redirect("index.html");
    });






