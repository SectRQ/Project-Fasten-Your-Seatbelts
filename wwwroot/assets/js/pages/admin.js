document.addEventListener("DOMContentLoaded", function () {
    FYSCloud.API.queryDatabase(
        "SELECT COUNT(*) AS numberOfUsers FROM user"
    ).then(function (data) {
        console.log(data);
        handleData(data);
    }).catch(function (reason) {
        console.log(reason);
    });
})

function handleData(data) {
    document.querySelector(".total_users").innerHTML = data[0]["numberOfUsers"];
}