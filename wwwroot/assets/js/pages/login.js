document.addEventListener("DOMContentLoaded", () => {
    const mail = document.querySelector('#mail').value;
    const wachtwoord = document.querySelector('#placeHolerPassword').value

    FYSCloud.API.queryDatabase(
        "SELECT * FROM User WHERE email = ? and pasword = ?",
        [mail, wachtwoord]
    ).then(function (data) {
        console.log(data);
        if (data = '') {
            alert("U moet nog een account aanmaken")
        }
    }).catch(function (reason) {
        console.log(reason);
    });
});


document.getElementById("register").addEventListener("click", function () {
    FYSCloud.URL.redirect("register.html");
});


document.querySelector("#aanmelden").addEventListener('click', async function (e) {

    e.preventDefault();

    const mail = document.querySelector('#mail').value;
    const wachtwoord = document.querySelector('#placeHolerPassword').value
    if (!mail|| !wachtwoord) {
        alert("Niet alle gegevens zijn ingevuld")
        return
    }

    FYSCloud.API.queryDatabase(
        "SELECT * FROM User WHERE email = ? and pasword = ?",
        [mail, wachtwoord]
    ).then(function (data) {
        console.log(data);
        console.log(data.length);
        // if (.length === 0) { console.log("Array is empty!") }

    }).catch(function (reason) {
        console.log(reason);
    });


    // FYSCloud.URL.redirect("index.html");

        // INSERT INTO `user`(`email`, `pasword`) VALUES ()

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
            html: `<h3>Beste gebruiker,<br>Er is een nieuw login op uw account!, was u dit niet? Verander meteen uw account
via deze link <a href="http://localhost:63342/CorWithMe/FYS/wwwroot/login.html">
LINK</a> en dan 'Wachtwoord vergeten.'<br>Namens, CorWithMe</h3>`,
        }).then(function (data) {
            console.log('data');
        }).catch(function (err) {
            console.log(err);
        });

})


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
//
// document.querySelector("#sendPassword").addEventListener('click', async function (e) {
//     console.log("0");
//     e.preventDefault();
//
//     const minimumKarakters1 = 8;
//     const password = document.querySelector('#placeHolerPassword').value;
//     const mail = document.querySelector('#mailForget').value;
//     if (!mail) {
//         alert("Vul een mail in!");
//         return;
//     }
//     if (mail) {
//         alert("Chek uw mail")
//     }
//
//     if (password.length < minimumKarakters1) {
//         alert("Wachtwoord moet minimaal 8 tekens hebben");
//         return;
//     }
//     // INSERT INTO `user`(`email`, `pasword`) VALUES ()
//
//     FYSCloud.API.sendEmail({
//         from: {
//             name: "CorWithMe",
//             address: "group@fys.cloud"
//         },
//         to: [
//             {
//                 name: mail,
//                 address: mail,
//                 subject: "RE: Wachtwoord veranderen",
//                 html: "<h1>Hello" + "</h1><p>This is an email :)</p>"
//             }
//         ],
//     }).then(function (data) {
//         console.log('data');
//     }).catch(function (err) {
//         console.log(err);
//     });
//
// })

//
//
//
//
//
//
//
//
//
