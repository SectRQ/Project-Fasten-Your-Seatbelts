document.addEventListener("DOMContentLoaded", function () {
    let countUsers = FYSCloud.API.queryDatabase("SELECT COUNT(*) AS numberOfUsers FROM user");
    let countMessages = FYSCloud.API.queryDatabase("SELECT COUNT(*) AS messages FROM contact_form");

    countUsers.then(
        function (data) {
            document.querySelector(".total_users").innerHTML = data[0]["numberOfUsers"];
        }
    )

    countMessages.then(
        function (data) {
            document.querySelector(".total_messages").innerHTML = data[0]["messages"];
        }
    )
})
