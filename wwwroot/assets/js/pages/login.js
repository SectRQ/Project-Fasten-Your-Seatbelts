/**
 * de js van login page
 * @author Hakan
 */

document.addEventListener("DOMContentLoaded", function () {
    otherPage();
    on();
    off();
    passwordChange();
    loginProcedure();
    eyePassword();
    ingelogdWeg();
})

/**
 * Deze functie zorgt ervoor dat je de register pagina zit als je klikt op maak een account
 * @see register page when click on 'maak nieuw account.'
 */
function otherPage() {
    document.getElementById("register").addEventListener("click", function () {
        FYSCloud.URL.redirect("register.html");
    });
}

/**
 * Login doen. als je geen account hebt niet in loggen. wel account inloggen.
 * @param user login
 */
function loginProcedure() {
    document.querySelector("#aanmelden").addEventListener('click',
        async function (e) {
            e.preventDefault();
            const mail = document.querySelector('#mail').value

            //Ik pak hier de value van de mail en wachtwoord dus wat de input is van die placeholders.

            const wachtwoord = document.querySelector('#placeHolerPassword').value

            // als niks ingevoerd alert teruggeve
            if (!mail && !wachtwoord) {
                return alert("Vul alle velden in!")
            }

            // als email ni ingevoerd alert
            if (!mail) {
                alert("Vul uw email in!")
                return;
            }

            if (!wachtwoord) {
                return alert("Vul uw wachtwoord in");
            }

            // data pakken van user en als de email en password ni overeenkomt dan alert geven.
            FYSCloud.API.queryDatabase(
                "SELECT email, id, name, last_name, admin FROM user WHERE email = ? and password = MD5(?)",
                [mail, wachtwoord]
            ).then(function (data) {
                console.log(data);
                if (data.length === 0) {
                    alert("U heeft nog geen account of uw wachtwoord/email klopt niet.")
                    return;
                }

                if (data.length > 1) {
                    alert("Error in mijn leven")
                    return;
                }

                data = data[0]
                console.log(data);

                // alle sets doen zodra er wordt ingelogd
                FYSCloud.Session.set("userId", data.id);
                FYSCloud.Session.set("userName", data.name + " " + data.last_name);
                FYSCloud.Session.set("userMail", data.email)

                console.log(FYSCloud.Session.get("userId"));

                if (data.admin === 1) {
                    FYSCloud.Session.set("admin", 1);
                    FYSCloud.URL.redirect("admin.html");
                } else {
                    FYSCloud.URL.redirect("index.html");
                }

                FYSCloud.API.sendEmail({
                    from: {
                        name: "CorWithMe",
                        address: "group@fys.cloud"
                    },
                    to: [
                        {
                            name: data.name,
                            address: mail,
                        }
                    ],
                    subject: "RE: Nieuwe login!",
                    html: `<h3>Beste ` + data.name + `,<br>Er is een nieuw login op uw account!, was u dit niet? Verander
 meteen uw account via deze link <a href="https://is106-4.fys.cloud/login.html">LINK</a> en dan 'Wachtwoord vergeten.'
 <br>Namens, CorWithMe</h3>`,
                }).then(function (data) {
                    console.log(data);
                }).catch(function (err) {
                    console.log(err);
                });
            }).catch(function (reason) {
                console.log(reason);
            });
        });
}

/**
 *
 * @param wachtwoord Je ziet de wachtwoord
 */
function eyePassword() {
//Hij pakt hier de placeholder waar je de wachtwoord invoert en het oog icoon
    const passwordField = document.querySelector("#placeHolerPassword");
    const eyeIcon = document.querySelector("#eye");

    eyeIcon.addEventListener("click", function () {
        this.classList.toggle("bi-eye");
        const type = passwordField.getAttribute("type") === "password" ? "text" : "password";
        passwordField.setAttribute("type", type);
    })
}

/**
 * Als je erop klikt krijg je de overlay te zien
 *
 * @see De block.
 */
function on() {
    let wachtwoordForgot = document.getElementById('wachtwoordForgot');
    wachtwoordForgot.addEventListener('click', function () {
        document.getElementById("overlay").style.display = "block";
    })
}

/**
 * Je ziet de overlay weggaan als je erop klikt
 * @see overlay weggaan
 */
function off() {
    let xButton = document.getElementById('leaveButton');
    xButton.addEventListener('click', function () {
        (document.getElementById("overlay").style.display = "none");
    })
}

/**
 * Je krijgt een mail en gaat naar een ander page
 *
 * @param passwordChange Je kan je wachtwoord veranderen.
 */

function passwordChange() {
    let sendPassword = document.getElementById('sendPassword');

    sendPassword.addEventListener('click', function (evt) {
        evt.preventDefault();
        let passwordChangeMail = document.getElementById('mailForget').value;

        if (!passwordChangeMail) {
            alert("Vul uw email in");
            return;
        }

        FYSCloud.API.queryDatabase(
            "SELECT special_code FROM user WHERE email = ?",
            [passwordChangeMail]
        ).then(function (data) {
            console.log(data[0])
            // als account niet bestaat een alert geven.
            if (data.length === 0) {
                alert("Voer een email in van een bestaand account!")
                return;
            }

            if (data.length > 1) {
                alert("Error in mijn leven")
                return;
            }

            // Guard clauses
            sendEmail(data[0]["special_code"]);
            alert("Bekijk uw mail!");
            (document.getElementById("overlay").style.display = "none");
        }).catch(function (reason) {
            console.log(reason);
        });
    });
}

/**
 * Je krijgt een mail om wachtwoord te veranderen.
 * @param specialCode krijg je om wachtwoord te veranderen.
 */
function sendEmail(specialCode) {
    let passwordChangeMail = document.getElementById('mailForget').value;

    FYSCloud.API.sendEmail({
        from: {
            name: "CorWithMe",
            address: "group@fys.cloud"
        },
        to: [
            {
                name: "Gebruiker",
                address: passwordChangeMail,
            }
        ],
        subject: "RE: Verander uw wachtwoord",
        html: `<h3>Beste gebruiker,<br>U heeft een verzoek gedaan om uw wachtwoord te veranderen.
 Dit kan gemakkelijk door op de link te klikken
 <a href="https://is106-4.fys.cloud/wachtwoord_veranderen.html">
LINK</a>. En dan uw email, speciale code en uw nieuw wachtwoord invullen. Jouw speciale code is:` + specialCode +
            `<br>Namens, CorWithMe</h3>`,
    }).then(function (data) {
        console.log(data);
    }).catch(function (err) {
        console.log(err);
    });
}

/**
 * Als je bent ingelofd dan krijg je 404 pagina  als je opeens naar de login pagina komt.
 * @see 404 page when unwantend event occurs
 */
function ingelogdWeg() {
    // Wanneer je ingelogd ben kan je niet naar de inlog pagina
    if (FYSCloud.Session.get("userId")) {
        location.href = "404.html";
    }
}