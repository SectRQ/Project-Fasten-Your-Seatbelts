document.addEventListener("DOMContentLoaded", function () {
    document.querySelector("#verify").addEventListener("click", evt => chekGeboortedatum(evt))
});

function chekGeboortedatum(evt) {

    evt.preventDefault();

    let mailVerify = document.querySelector("#mailVerify").value;
    let geboorteDatumVerify = document.querySelector(".geboorteDatum").value;
    console.log(geboorteDatumVerify);
    FYSCloud.API.queryDatabase(
        " SELECT u.id , u.email, u.birth, v.verified FROM verification v INNER JOIN user u ON v.user_id = u.id where u.birth = ? AND u.email = ? AND v.verified = ?",
        [geboorteDatumVerify, mailVerify, 0]
    ).then(function (data) {
        console.log(data);
        const database = data[0]
        console.log(database)
        // const verified = verification["verified"]
        // if (verified == 1) {
        //     return alert("U bent al geverifieerd.")
        // } else if (data == 0) {
        //     return alert("De gegevens zijn niet bekend bij ons!");
        // } else {
        //     return alert("Het is gelukt! U bent geverifieerd")
        // }
        if (database == undefined) {
            return alert("De gegevens zijn niet bekend bij ons!")
        } else {
            alert("U bent officieel geverifieerd!");
        }
    }).catch(function (err)  {
            console.log(err);
            // })
        });

}


// const code = FYSCloud.URL.queryString("code");
// let userId = 0;
//
// const code = 123;
//
// FYSCloud.API.queryDatabase(
//     "SELECT * FROM fys_is106_4_mockup.verification WHERE code = ?", [123]
// ).then(function (data) {
//     console.log(data);
//
//     // FYSCloud.API.queryDatabase( // Inner join Query MySQL
//     //     "SELECT u.id, u.email, u.birth, v.verified, v.code FROM fys_is106_4_mockup.verification v INNER JOIN  fys_is106_4_mockup.user u ON v.user_id = ?",
//     //     [data[0].userId]
//     // ).then(function(data) {
//     //     console.log(data[0]);
//     //     userId = data[0].id;
//     // }).catch(function(reason) {
//     //     console.log(reason);
//     // });
// }).catch(function (reason) {
//     console.log(reason);
// });
//
// document.querySelector("#verify").addEventListener('click', (e) => {
//     e.preventDefault();
//
//     FYSCloud.API.queryDatabase(
//         "UPDATE fys_is106_4_mockup.verification SET verified=1 WHERE code=?",
//         [code]
//     ).then(function (data) {
//         console.log(data);
//     }).catch(function (reason) {
//         console.log(reason);
//     });
// })
//
//
// function generateRandomNumber() {
//     let minm = 100000;
//     let maxm = 999999;
//     return Math.floor(Math.random() * (maxm - minm + 1)) + minm;
// }
