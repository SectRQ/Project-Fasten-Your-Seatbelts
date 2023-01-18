document.addEventListener("DOMContentLoaded", function () {
    verified();

    /** Globale variabelen **/
    const name = document.querySelector("#name-1");
    const provincie = document.querySelector("#staat");
    const email = document.querySelector("#profiel-mail");
    const uploadedImage = document.querySelector("#profilePreview");
    const biografie = document.querySelector(".bio-text");
    const interest1 = document.querySelector(".it1");
    const interest2 = document.querySelector(".it2");
    const interest3 = document.querySelector(".it3");
    const userId = FYSCloud.Session.get("userId");

    const matchId = FYSCloud.URL.queryString("id");
    console.log(matchId)

    if (!matchId) {
        FYSCloud.URL.redirect("travelers.html");
        return;
    }

    /**
     * Gegevens van de matcher worden hier uit de database gehaald.
     * **/
    FYSCloud.API.queryDatabase("SELECT id, birth, name, profile_picture, last_name, state, email, bio, interest_one, interest_two, interest_three FROM user WHERE id=?", [matchId])
        .then(function (data) {
            const match = data[0];
            const date = new Date(match["birth"]);
            const today = new Date();
            const yearOld = today.getFullYear() - date.getFullYear();
            name.innerHTML = match["name"] + " " + match["last_name"] + ", " + `${yearOld}`;
            provincie.innerHTML = match["state"];
            email.innerHTML = match["email"];
            uploadedImage.src = match["profile_picture"];
            interest1.innerHTML = match["interest_one"];
            interest2.innerHTML = match["interest_two"];
            interest3.innerHTML = match["interest_three"];
            if (match["bio"] === "Vul hier u biografie in. Klaar? klik dan op de check knop.") {
                biografie.innerHTML = "Geen biografie aanwezig."
            } else {
                biografie.innerHTML = match["bio"];
            }
            console.log(data);
        }).catch(function (reason) {
        console.log(reason);
    });

    /**
     * Vriend word toegevoegd in de database.
     * **/
    const btnFriend = document.querySelector("#addVriendBtn");
    btnFriend.addEventListener("click", function () {
        document.querySelector(".verzoekStatus").innerHTML = "Afwachten..";
        btnFriend.style.pointerEvents = "none";
        alert("Vriendschap verzoek is verzonden!");
        FYSCloud.API.queryDatabase("INSERT INTO friend_request (from_request_id, to_request_id, accepted) VALUES (?,?,?)", [userId, matchId, "Afwachten.."])
            .then(function (data1) {
                console.log(data1);
            }).catch(function (reason1) {
            console.log(reason1);
        });
    });

    /**
     * Hier word "voeg toe" knop veranderd naar "afwachten".
     * **/
    FYSCloud.API.queryDatabase("SELECT accepted FROM friend_request WHERE from_request_id=? AND to_request_id=? AND accepted=?", [userId, matchId, "Afwachten.."])
        .then(function (data) {
            const wait = data[0];
            if (wait) {
                document.querySelector(".verzoekStatus").innerHTML = wait["accepted"];
                btnFriend.style.pointerEvents = "none";
            } else {
                document.querySelector(".verzoekStatus").innerHTML = "Voeg toe";
            }
            console.log(data);
        });

    /**
     * Gegevens worden zichtbaar als persoon een vriend is.
     * **/
    FYSCloud.API.queryDatabase("SELECT * FROM friends WHERE user_id_me=? AND user_id_friend=?", [userId, matchId])
        .then(function (data) {
            const user = data[0];
            let blurryMail = document.querySelector("#blurredMail");
            if (user) {
                blurryMail.classList.remove("two-blur");
                blurryMail.style.userSelect = "revert";
                btnFriend.innerHTML = "Jouw vriend!";
                btnFriend.style.pointerEvents = "none";
            }
            console.log(data);
        });
});

/**
 * Functie die een icoontje aanmaakt en toevoegt aan de profielpagina als die is verified
 * **/
function verified() {
    const verifySpan = document.querySelector(".verified-match");
    const verifyIcon = document.createElement("i");
    verifyIcon.setAttribute("class", " fa-solid fa-circle-check");
    FYSCloud.API.queryDatabase("SELECT verified FROM user WHERE id = ?", [FYSCloud.URL.queryString("id")])
        .then(function (data) {
            const verify = data[0]
            if (verify["verified"] === 1) {
                return verifySpan.appendChild(verifyIcon)
            }
        }).catch(function (reason) {
        console.log(reason)
    });
}