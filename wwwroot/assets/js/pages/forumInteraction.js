document.addEventListener("DOMContentLoaded", function () {
open();
close();
})

function open() {
    let openOverlayButton = document.getElementById("voegVraag");
    openOverlayButton.addEventListener("click", function () {
        if (!FYSCloud.Session.get("userMail")) {
            alert("U moet inloggen om een vraag te kunnen stellen");
            return;
        }
        document.getElementById("overlayForum").style.display = "block";
    })
}

function close() {
    let leaveOverlay = document.getElementById("leaveOverlay")
    leaveOverlay.addEventListener("click", function () {
        document.getElementById("overlayForum").style.display = "none";
    })
}

