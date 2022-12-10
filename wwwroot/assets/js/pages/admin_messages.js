document.addEventListener("DOMContentLoaded", function () {
    let countMessages = FYSCloud.API.queryDatabase("SELECT * FROM contact_form");

    countMessages.then(
        function (data) {
            data.forEach(message => {
                let row = document.createElement("tr");

                let sender = document.createElement("td");
                sender.innerHTML = message["sender"];

                let email = document.createElement("td");
                email.innerHTML = message["email"];

                let msg = document.createElement("td");
                msg.innerHTML = message["message"];

                row.appendChild(sender);
                row.appendChild(email);
                row.appendChild(msg);

                document.querySelector("#customers").appendChild(row);
            });
            document.createElement("td");
            document.querySelector(".total_messages").innerHTML = data[0]["messages"];
        }
    )
})
