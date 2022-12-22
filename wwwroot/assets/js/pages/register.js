document.addEventListener("DOMContentLoaded", function () {
    passwordEye1();
    passwordEye2();
    registreerProces();
    generateRandomNumber()
    sendEmail();
    createUser();
})

/**
 * Function to create a user
 * @param user
 */
function createUser(user) {
    console.log(user);
    FYSCloud.API.queryDatabase(
        "INSERT INTO user (email, password,  name, last_name, state, birth, special_code) VALUES (?, MD5(?), ?,?, ?, ?, ?)",
        [user.email, user.wachtwoord, user.naam, user.achternaam, user.provincie, user.birthday, user.specialCode]
    ).then(function (data) {
        FYSCloud.Session.set("userId", data.insertId);
        FYSCloud.Session.set("userMail", user.email);
        FYSCloud.Session.set("userName", user.naam + " " + user.achternaam);
        // FYSCloud.API.queryDatabase(
        //     "INSERT INTO verification (code, user_id) VALUES (? ?)",
        // [user.specialCode, data.insertId]
        // ).then(function (data) {
        //   console.log(data)
        // }).catch(reason => {
        //     console.log(reason);
        // })


        // FYSCloud.API.queryDatabase(
        //     "SELECT u.id, u.special_code FROM fys_is106_4_dev.verification v INNER JOIN  fys_is106_4_dev.user u ON v.user_id = ?",

        console.log(data);
    }).catch(function (reason) {
        console.log(reason);
    })
}

/**
 * Wachtwoord oogje laten werken
 * @see wachtwoord input
 */
function passwordEye1() {
// Wachtwoord pakken en het oogje pakken om vervolgens te gebruiken in functie.
    const passwordFieldRepeat = document.querySelector("#placeHolerPasswordRepeat");
    const eyeIcon = document.querySelector("#eye");

    eyeIcon.addEventListener("click", function () {
        this.classList.toggle("bi-eye");
        const type = passwordFieldRepeat.getAttribute("type") === "password" ? "text" : "password";
        passwordFieldRepeat.setAttribute("type", type);
    })
}

/**
 * Wachtwoord van wachtwoord herhalen kunnen zien
 * @see wachtoord input
 */
function passwordEye2() {
    const passwordField = document.querySelector("#placeHolerPassword")
    const eyeIcon0 = document.querySelector("#eye0")
    eyeIcon0.addEventListener("click", function () {
        this.classList.toggle("bi-eye");
        const type = passwordField.getAttribute("type") === "password" ? "text" : "password";
        passwordField.setAttribute("type", type);
    })
}

/**
 * Email verzenden bij het registreren, cheken op juiste input, account verwerken in database.
 * @param user
 */
function registreerProces() {
    document.querySelector("#makeAccount").addEventListener('click', async function (e) {
        e.preventDefault();

        // Dit zijn alle variabelen die de value pakken van de placeholder.
        const email = document.querySelector("#email").value;
        const naam = document.querySelector("#firstName").value;
        const achternaam = document.querySelector("#lastName").value;
        const wachtwoord = document.querySelector('#placeHolerPassword').value;
        const wachtwoordRepeat = document.querySelector('#placeHolerPasswordRepeat').value;
        const geboorteDatum = document.querySelector('#geboorteDatum').value;
        console.log(geboorteDatum)
        const minimumKarakters = 8;
        const datum = new Date();
        const provincie = document.querySelector('.filter-input-provincie').value;

        // als er een place holder niet wordt ingevuld krijg je een alert en wordt er geen account aangemaakt.
        if (!(email && naam && achternaam)) {
        }

        if (!email || !naam || !achternaam || !wachtwoord || !wachtwoordRepeat || !geboorteDatum) {
            alert("Niet alle velden zijn ingevuld!");
            return;
        }

        if (!provincie) {
            alert("Kies een provincie");
            return;
        }

        if (wachtwoord !== wachtwoordRepeat) {
            alert("Wachtwoorden komen niet met elkaar overeen!");
            return;
        }

        if (wachtwoord.length < minimumKarakters) {
            alert("Wachtwoord moet minimaal 8 tekens hebben");
            return;
        }

        // cheken of er een hoofdletter/nummer is gebruikt.
        let pass = wachtwoord;
        let regex = new RegExp(/^(.*[A-Z].*)$/);
        let valid = regex.test(pass);
        let regex2 = new RegExp(/[0-9]/);
        let valid2 = regex2.test(pass);

        if (valid) {
        } else {
            alert("Uw wachtwoord moet minimaal 1 hoofdletter hebben.");
            return;
        }

        if (valid2) {
        } else {
            alert("Uw wachtwoord moet minimaal 1 nummer hebben.");
            return;
        }

        FYSCloud.API.queryDatabase(
            "SELECT * FROM user WHERE email = ?",
            [email]
        ).then(function (data) {
            if (data.length === 1) {
                alert("U heeft al een account met deze email.");
                return;
            }

            // insert user
            const user = {
                naam: naam, achternaam: achternaam, email: email, wachtwoord: wachtwoord,
                provincie: provincie, birthday: geboorteDatum, specialCode: generateRandomNumber()
            };


            // Insert Query met de fyscloud querydatabase
            createUser(user);

            if (email || naam || achternaam || wachtwoord || wachtwoordRepeat || geboorteDatum) {
                alert("U kunt optioneel uw account verifiëren via uw mail.");
                sendEmail(naam, email);
                goToOtherPage();
            }

        }).catch(function (reason) {
            console.log(reason);
        });
    });
}

function generateRandomNumber() {
    let minm = 100000;
    let maxm = 999999;
    return Math.floor(Math.random() * (maxm - minm + 1)) + minm;
}

/**
 * Email verzenden
 * @see email wanneer inloggen
 */
function sendEmail(naam, email) {
    FYSCloud.API.sendEmail({
        from: {
            name: "CorWithMe",
            address: "group@fys.cloud"
        },
        to: [
            {
                name: naam,
                address: email,
            }
        ],
        subject: "RE: Verifieer uw account",
        html: `<h2>Beste ${naam},</h2> <h4>fijn dat je bij ons een account wilt aanmaken! <br> klik op deze </h4>

<h3>
<a href="https://www.corendon.nl/?gclid=CjwKCAiAv9ucBhBXEiwA6N8nYCRBNmvoKOw0AZTPxdhPqWoio8HqwEfhInFR9omr3elQUT2j709fVxoCpnIQAvD_BwE&gclsrc=aw.ds">
LINK</a> voor de actuele vluchtaanbiedingen van Corendon. Hier kunt u uw zelf verivieren:
<a href="https://is106-4.fys.cloud/verify.html">
LINK</a></h3>
<h>en bevestig uw account!</h> Namens, CorWithMe`,
    }).then(function (data) {
        console.log(data);
    }).catch(function (err) {
        console.log(err);
    });
}

/**
 * Je gaat naar homepage na het inloggen
 * @see homePage
 */
function goToOtherPage() {
    FYSCloud.URL.redirect("index.html");
}