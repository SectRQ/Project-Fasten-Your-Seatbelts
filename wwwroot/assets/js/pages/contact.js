document.addEventListener("DOMContentLoaded", function () {
    verzendMessage();

    let contactName = document.querySelector("#name");
    let contactEmail = document.querySelector("#email");

    let username = FYSCloud.Session.get("userName")
    let email = FYSCloud.Session.get("userMail");

    if (username && email) {
        contactName.value = username;
        contactEmail.value = email;
    }

    FYSCloud.API.queryDatabase("SELECT * FROM faq")
        .then(function (data) {
            data.forEach(datas => {
                getQsDB(datas)
            });
        }).catch(function (reason) {
    })

    function getQsDB(data) {
        FYSCloud.Utils.fetchAndParseHtml("assets/templates/vraagTemplate.html")
            .then(function (html) {
                const faq = html[0];
                faq.querySelector('.titelFaq').innerHTML = data["vraag"];
                faq.querySelector('.vraagFaq').innerHTML = data["beantwoord"];

                console.log(data);

                document.querySelector(".vragenContainer").appendChild(faq);

            }).catch(function (reason) {
            console.log(reason);
        });
    }


    function verzendMessage(evt) {
        let verzenden = document.querySelector(".verzendMessage");
        verzenden.addEventListener("click", function () {
            let naam = document.getElementById("name").value;
            let email = document.getElementById("email").value;
            let message = document.getElementById("message").value;
            if (!naam || !email || !message) {
                alert("Vul alle gegevens in")
                return;
            }
            FYSCloud.API.queryDatabase(
                "INSERT INTO contact_form (sender, email,  message) VALUES (?, ?, ?)",
                [naam, email, message]
            ).then(function (data) {
                console.log(data);
                alert("We hebben uw bericht succescol ontvangen! Bekijk eventueel uw mail")
                FYSCloud.API.sendEmail({
                    from: {
                        name: "Contact",
                        address: "group@fys.cloud"
                    },
                    to: [
                        {
                            name: naam,
                            address: email
                        }
                    ],
                    subject: "Contact",
                    html: "<h1>Hallo beste gebruiker!</h1><p> Wij hebben uw vraag ontvangen en zullen dit zo spoedig mogelijk " +
                        "behandelen. Bedankt voor het contact opnemen met het Corwithmeteam! <p> ,mvg Het CWM team</p>"
                }).then
            }).catch(function (reason) {
                console.log(reason);
            });
        });

        // FYSCloud.API.queryDatabase(
        //     "SELECT name, email FROM user WHERE id = ?",
        //     [userId]
        // ).then(function(data) {
        //     const contact = data[0];
        //     contact.innerHTML
        //     console.log(data);
        // }).catch(function(reason) {
        //     console.log(reason);
        // });


    }
});





