


document.getElementById("register").addEventListener("click", function () {
    FYSCloud.URL.redirect("register.html");
});


document.querySelector("#aanmelden").addEventListener('click', async function (e) {
    console.log("0");
    e.preventDefault();

    const mail = document.querySelector('#mail').value;
    const wachtwoord = document.querySelector('#placeHolerPassword').value
    if (!mail|| !wachtwoord) {
        alert("Niet alle gegevens zijn ingevuld")
        return
    }
    FYSCloud.URL.redirect("index.html");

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
                    subject: "RE: Verifieer je account",
                    html: "<h1>Hello" + "</h1><p>This is an email :)</p>"
                }
            ],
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
document.querySelector("#sendPassword").addEventListener('click', async function (e) {
    console.log("0");
    e.preventDefault();

    const mail = document.querySelector('#mailForget').value;
    if (!mail) {
        alert("Vul een mail in!");
        return;
    }
    if (mail) {
        alert("Chek uw mail")
    }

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
                subject: "RE: Wachtwoord veranderen",
                html: "<h1>Hello" + "</h1><p>This is an email :)</p>"
            }
        ],
    }).then(function (data) {
        console.log('data');
    }).catch(function (err) {
        console.log(err);
    });

})

//
//
//
//
//
//
//
//
//
