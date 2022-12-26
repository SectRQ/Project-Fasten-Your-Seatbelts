document.addEventListener("DOMContentLoaded", function () {
    let messages = FYSCloud.API.queryDatabase("SELECT * FROM contact_form");

    messages.then(
        function (data) {
            data.forEach(message => {
                let row = document.createElement("tr");

                let sender = document.createElement("td");
                sender.innerHTML = message["sender"];

                let email = document.createElement("td");
                email.innerHTML = message["email"];

                let msg = document.createElement("td");
                msg.innerHTML = message["message"];

                let createdAt = document.createElement("td");
                let yourDate = new Date(message["created_at"]);
                createdAt.innerHTML = yourDate.toLocaleString('nl-NL', { timeZone: 'UTC' });

                row.appendChild(sender);
                row.appendChild(email);
                row.appendChild(msg);
                row.appendChild(createdAt);

                document.querySelector("#customers").appendChild(row);
            });
            document.createElement("td");
            document.querySelector(".total_messages").innerHTML = data[0]["messages"];
        }
    )
})
