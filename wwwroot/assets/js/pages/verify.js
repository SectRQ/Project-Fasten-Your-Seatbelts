document.addEventListener("DOMContentLoaded", function () {
    // document.querySelector("#verify").addEventListener("click", evt => chekGeboortedatum(evt))
    selectData();
});

//
// function insertData() {
//     let verifyButton = document.querySelector("#verify");
//     verifyButton.addEventListener("click", function (){
// alert("test")
//
//     let mailVerify = document.querySelector("#mailVerify").value;
//     FYSCloud.API.queryDatabase(
//         "INSERT INTO verify_correct (email) VALUES (?)",
//         [mailVerify]
//     ).then(function (data) {
//         console.log(data)
//         selectData()
// }).catch(function (err){
//     console.log(err);
//     })
//     })
// }

// " SELECT u.id , u.email, u.birth, v.verified, v.email FROM verify_correct v INNER JOIN user u ON v.email = u.email ",




function selectData() {

        let verifyButton = document.querySelector("#verify");
    verifyButton.addEventListener("click", function () {

        let mailVerify = document.querySelector("#mailVerify").value;

        FYSCloud.API.queryDatabase(
            " UPDATE user SET verified = 1 WHERE email = ?",
            [mailVerify]
        ).then(function (dataInner) {

            if (dataInner == true) {
                return alert("U bent al geverifieerd.")
            }
            alert("U bent officieel geverifieerd.")
            FYSCloud.URL.redirect("index.html");

            // const verified = verification["verified"]
            // if (verified == 1) {
            //     return alert("U bent al geverifieerd.")
            // } else if (data == 0) {
            //     return alert("De gegevens zijn niet bekend bij ons!");
            // } else {
            //     return alert("Het is gelukt! U bent geverifieerd")
            // }
        }).catch(function (err) {
            console.log(err);
            // })
        });
    })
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
