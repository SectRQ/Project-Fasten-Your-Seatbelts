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
    console.log("0")
    e.preventDefault();

    const email = document.querySelector("#email").value;
    const naam = document.querySelector("#firstName").value;
    const achternaam = document.querySelector("#lastName").value;

    // INSERT INTO `user`(`email`, `pasword`) VALUES ()

    FYSCloud.API.sendEmail({
        from: {
            name: "CorWithMe",
            address: "group@fys.cloud"
        },
        to: [
            {
                name: naam, achternaam,
                address: email,
                subject: "RE: Verifieer je account",
                html: `<a href='https://google.com'/>link</a>`
            }
        ],
    }).then(function (data) {
        console.log('data');
    }).catch(function (err) {
        alert(err);
    });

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

