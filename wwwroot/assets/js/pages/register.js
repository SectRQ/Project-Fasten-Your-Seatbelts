document.addEventListener("DOMContentLoaded", () => {
    FYSCloud.API.queryDatabase(
        "SELECT * FROM user;"
    ).then(function (data) {
        // console.log(data[0]);
    }).catch(function (reason) {
        console.log(reason);
    });

    FYSCloud.API.queryDatabase(
        "INSERT INTO user (email, pasword,  name, last_name, birth, state) VALUES (?, ?, ?,?, ?, ?)",
        ["Fahim@test.nl", "Welkom123", "Fahim", "Faqiri", yourDate, "Noord-Holland"]
    ).then(function (data) {
        console.log(data + "Deze console log");
    }).catch(function (reason) {
        console.log(reason);
    })

    createUser();
})

function createUser(user) {
    console.log(user);
    FYSCloud.API.queryDatabase(
        "INSERT INTO user (email, pasword,  name, last_name, state, birth) VALUES (?, ?, ?,?, ?, ?)",
        [user.email, user.wachtwoord, user.naam, user.achternaam, user.provincie, user.birthday]
    ).then(function (data) {
        console.log(data);
    }).catch(function (reason) {
        console.log(reason);
    })
}

const passwordField = document.querySelector("#placeHolerPassword")
const eyeIcon0 = document.querySelector("#eye0")
const passwordFieldRepeat = document.querySelector("#placeHolerPasswordRepeat");
const eyeIcon = document.querySelector("#eye");

eyeIcon.addEventListener("click", function () {
    this.classList.toggle("bi-eye");
    const type = passwordFieldRepeat.getAttribute("type") === "password" ? "text" : "password";
    passwordFieldRepeat.setAttribute("type", type);
})

eyeIcon0.addEventListener("click", function () {
    this.classList.toggle("bi-eye");
    const type = passwordField.getAttribute("type") === "password" ? "text" : "password";
    passwordField.setAttribute("type", type);
})

document.querySelector("#makeAccount").addEventListener('click', async function (e) {
    e.preventDefault();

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



    var pass = wachtwoord;
    var regex = new RegExp(/^(.*[A-Z].*)$/);
    var valid = regex.test(pass);
    var regex2 = new RegExp( /[0-9]/);
    var valid2 = regex2.test(pass);

    if (valid ) {
    } else {
        alert("Uw wachtwoord moet minimaal 1 hoofdletter hebben.");
        return;
    }

    if (valid2) {
    } else {
        alert("Uw wachtwoord moet minimaal 1 nummer hebben.");
        return;
    }



    // insert user


    const user = {
        naam: naam, achternaam: achternaam, email: email, wachtwoord: wachtwoord,
        provincie: provincie, birthday: geboorteDatum
    };
    console.log(user);
    createUser(user);


    if (email || naam || achternaam || wachtwoord || wachtwoordRepeat || geboorteDatum) {
        alert("Verifieer uw account via uw mail");

        // Insert Query met de fyscloud querydatabase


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
<h3><a href="http://localhost:63342/CorWithMe/FYS/wwwroot/verify.html?_ijt=r4kn0h11hmdumnjaqvu6lgl2ji?code=JK3S12IW">
LINK</a></h3>
<h4>en bevestig uw account!</h4> Namens, CorWithMe`,
        }).then(function (data) {
            console.log(data);
        }).catch(function (err) {
            console.log(err);
        });
    }



    // try {
    //     const emailResponse = FYSCloud.API.sendEmail({
    //         from: {
    //             name: "Group",
    //             address: "group@fys.cloud"
    //         },
    //         to: [
    //             {
    //                 name: naam, achternaam,
    //                 address: 'hakanbektas934@gmail.com',
    //                 subject: "RE: Verifieer je account",
    //                 html: `<a href='https://google.com'/>link</a>`
    //             }
    //         ],
    //     }).then(function (data) {
    //         console.log(data);
    //     }).catch(function (reason) {
    //         console.log(reason);
    //     });
    // } catch (err) {
    //     alert(err)
    // }


})

