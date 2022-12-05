
document.addEventListener("DOMContentLoaded", function () {
FYSCloud.API.queryDatabase(
    "INSERT INTO contactformulier (naam, email,  text) VALUES (?, ?, ?)",
    [contacatformulier.naam, contactformulier.email, contactformulier.text]
).then(function (data) {
    console.log(data);
}).catch(function (reason) {
    console.log(reason);
});

});



FYSCloud.API.sendEmail({
    from: {
        name: "Contact",
        address: "group@fys.cloud"
    },
    to: [
        {
            name: "kaan",
            address: "Kaan.Karacaer@hva.nl"
        }
    ],
    subject: "Contact",
    html: "<h1>Hallo beste gebruiker!</h1><p> Wij hebben uw vraag ontvangen en zullen dit zo spoedig mogelijk " +
        "behandelen. Bedankt voor het contact opnemen met het Corwithmeteam! <p> ,mvg Het CWM team</p>"
    }).then

FYSCloud.API.queryDatabase(
    "INSERT INTO contactformulier (naam, email,  text) VALUES (?, ?, ?)",
    [contacatformulier.naam, contactformulier.email, contactformulier.text]
).then(function (data) {
    console.log(data);
}).catch(function (reason) {
    console.log(reason);
});





