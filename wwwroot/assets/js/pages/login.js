document.addEventListener("DOMContentLoaded", function () {
    translate();
    otherPage();
    on();
    off();
    sendEmail();
    passwordChange();
    loginProcedure();
    eyePassword();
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

            if (!mail || !wachtwoord) {
                alert("Niet alle gegevens zijn ingevuld")
                return
            }

            FYSCloud.API.queryDatabase(
                "SELECT * FROM User WHERE email = ? and password = ?",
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

                // Guard clauses

                console.log(data.id)
                FYSCloud.Session.set("userId", data.id);
                console.log(FYSCloud.Session.get("userId"));
                FYSCloud.URL.redirect("index.html");

                FYSCloud.API.sendEmail({
                    from: {
                        name: "CorWithMe",
                        address: "group@fys.cloud"
                    },
                    to: [
                        {
                            name: mail,
                            address: mail,
                        }
                    ],
                    subject: "RE: Nieuwe login!",
                    html: `<h3>Beste gebruiker,<br>Er is een nieuw login op uw account!, was u dit niet? Verander meteen
 uw account via deze link <a href="http://localhost:63342/CorWithMe/FYS/wwwroot/login.html">
LINK</a> en dan 'Wachtwoord vergeten.'<br>Namens, CorWithMe</h3>`,
                }).then(function (data) {
                    console.log('data');
                }).catch(function (err) {
                    console.log(err);
                });
            }).catch(function (reason) {
                console.log(reason);
            });
        });
}

/**
 * Hij veranderd type wachtwoord naar text als je x waardoor je de wachtwoord wel kan zien.
 * @param wachtwoord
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
 * Je kan je wachtwoord veranderen. Je krijgt een mail en gaat naar een ander page
 * @param passwordChange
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
        }).catch(function (reason) {
            console.log(reason);
        });
    });
}

/**
 * Pagina vertalen
 * @see translated
 */
function translate() {
    let initialLanguage = "nl";

    let translations = {
        login: {
            sideText: {
                nl: "Vindt uw reisgenoot met CorWithMe",
                en: "Find your travelmate with CorWithMe"
            },
            aanmelden: {
                nl: "Aanmelden",
                en: "Sign Up"
            },
            passwordForget: {
                nl: "Wachtwoord vergeten?",
                en: "Forget password?"
            },
            instruction: {
                nl: "Vul uw mail in en verander <br> uw wachtwoord via uw mail.",
                en: "Fill in your email and change your <br> password through your email"
            },
            verzendPassword: {
                nl: "Verzend",
                en: "Send"
            },
            passwordForget: {
                nl: "Uw wachtwoord vergeten?",
                en: "Forgot your password?"
            },
            noAccount: {
                nl: "Nog geen account? Maak hier uw gratis <br> account aan!",
                en: "No account yet? Create your free <br> account here!"
            },
            sendToRegister: {
                nl: "Nieuw account aanmaken",
                en: "Create new account"

            }

        },
        sideTextVervolg: {
            nl: "en geniet van een vakantie vol met gezelschap.",
            en: "and enjoy your vacation full with joyness."
        }

    };

    FYSCloud.Localization.setTranslations(translations);
    FYSCloud.Localization.switchLanguage(initialLanguage);

    document.querySelector("#localizationLanguageSwitch").value = initialLanguage;

    document.querySelector("#localizationLanguageSwitch").addEventListener("change", function () {
        FYSCloud.Localization.switchLanguage(this.value);
    });
}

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
 <a href="http://localhost:63342/CorWithMe/wwwroot/wachtwoord_veranderen.html">
LINK</a>. En dan uw email, speciale code en uw nieuw wachtwoord invullen. Jouw speciale code is:` + specialCode +
`<br>Namens, CorWithMe</h3>`,
    }).then(function (data) {
        console.log(data);
    }).catch(function (err) {
        console.log(err);
    });
}