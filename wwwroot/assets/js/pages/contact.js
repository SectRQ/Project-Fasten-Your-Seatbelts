
document.addEventListener("DOMContentLoaded", function () {
    document.querySelector("#name").value = FYSCloud.Session.get("userName");
    document.querySelector("#email").value = FYSCloud.Session.get("userMail");
    verzendMessage();
});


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

    FYSCloud.API.queryDatabase(
        "SELECT name, email FROM user WHERE id = ?",
        [userId]
    ).then(function(data) {
        const contact = data[0];
        contact.innerHTML
        console.log(data);
    }).catch(function(reason) {
        console.log(reason);
    });



}



