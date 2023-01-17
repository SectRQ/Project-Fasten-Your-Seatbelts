/**
 * de js van passwordChange page
 * @author Hakan Bektas
 */

//32
document.addEventListener("DOMContentLoaded", function () {
    seePassword();
    changePasswoord();
})

/**
 *
 *
 * @password password veranderen
 */
function changePasswoord() {
    let change = document.querySelector('#change');
    change.addEventListener('click', async function () {

        let mail = document.getElementById('emailRepeat').value;
        let passwordValue = document.getElementById('passwordChangee').value;
        let specialCode = document.getElementById('specialCode').value;

        if (!mail || !passwordValue) {
            alert("U moet alle gegevens invullen")
        }

        if (passwordValue.length < 8) {
            alert("Uw wachtwoord moet minimaal 8 tekens hebben!");
            return;
        }

        let pass = passwordValue;
        let regex = new RegExp(/^(.*[A-Z].*)$/);
        let valid = regex.test(pass);
        let regex2 = new RegExp(/[0-9]/);
        let valid2 = regex2.test(pass);

        // als het wachtwoord de benodigde eisen bevat ga verder anders alert.
        if (valid) {
        }
        else {
            alert("Uw wachtwoord moet minimaal 1 hoofdletter hebben.");
            return;
        }

        if (valid2) {
        }
        else {
            alert("Uw wachtwoord moet minimaal 1 nummer hebben.");
            return;
        }


        FYSCloud.API.queryDatabase(
            "SELECT email, password, special_code FROM User WHERE email = ? and special_code = ?",
            [mail, specialCode]
        ).then(function (data) {
            if (data.length > 1) {
                alert("error in mijn leven")
                return;
            }
            if (data.length === 0) {
                alert("Voer uw mail in van uw account of vul de juiste speciale code in!")
                return;
            }
            console.log(data);

            FYSCloud.API.queryDatabase(
                "UPDATE User SET password = MD5(?) WHERE email = ?",
                [passwordValue, mail]
            ).then(function (data) {
                alert("Uw wachtwoord is succesvol veranderd!")
                console.log(data);
            }).catch(function (reason) {
                console.log(reason);
            });
            FYSCloud.URL.redirect("login.html");
        }).catch(function (reason) {
            console.log(reason);
        });
    });
}

/**
 *
 *
 * @param wachtwoord Hij Veranderd type wachtwoord naar text als je erop klikt waardoor je de wachtwoord wel kan zien.
 */
function seePassword() {
//Hij pakt hier de placeholder waar je de wachtwoord invoert en het oog icoon
    const passwordField = document.querySelector("#passwordChangee");
    const eyeIcon = document.querySelector("#eyeChange");

    eyeIcon.addEventListener("click", function () {
        this.classList.toggle("bi-eye");
        const type = passwordField.getAttribute("type") === "password" ? "text" : "password";
        passwordField.setAttribute("type", type);
    });
}