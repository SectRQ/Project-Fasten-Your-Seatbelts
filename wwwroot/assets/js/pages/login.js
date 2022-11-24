

document.getElementById("aanmelden").addEventListener("click", function () {
    FYSCloud.Session.set("loggedin", true);
    FYSCloud.URL.redirect("index.html");
});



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
// document.querySelector("#aanmelden").addEventListener('click', async function (e) {
//     console.log("0");
//     e.preventDefault();
//
//     const email = document.querySelector("#mail").value;
//
//     // INSERT INTO `user`(`email`, `pasword`) VALUES ()
//
//     FYSCloud.API.sendEmail({
//         from: {
//             name: "CorWithMe",
//             address: "group@fys.cloud"
//         },
//         to: [
//             {
//                 name: email,
//                 address: email,
//                 subject: "RE: Verifieer je account",
//                 html: "<h1>Hello"+ "</h1><p>This is an email :)</p>"
//             }
//         ],
//     }).then(function (data) {
//         console.log('data');
//     }).catch(function (err) {
//         console.log(err);
//     });
//
//
//
//
//
//
//
//
//
