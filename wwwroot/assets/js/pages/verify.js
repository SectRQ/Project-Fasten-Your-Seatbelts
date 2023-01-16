document.addEventListener("DOMContentLoaded", function () {
    selectData();
});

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
        }).catch(function (err) {
            console.log(err);
        });
    })
}

