
document.addEventListener("DOMContentLoaded", function () {
verzendMessage();

});







function verzendMessage() {
    let verzenden = document.querySelector(".verzendMessage");
    verzenden.addEventListener("click", function () {
        let naam = document.getElementById("name").value;
        let email = document.getElementById("email").value;
        let message = document.getElementById("message").value;
        FYSCloud.API.queryDatabase(
            "INSERT INTO contactformulier (naam, email,  text) VALUES (?, ?, ?)",
            [naam, email, message]
        ).then(function (data) {
            console.log(data);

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
}



