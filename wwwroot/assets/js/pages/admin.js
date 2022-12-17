document.addEventListener("DOMContentLoaded", function () {
    if (FYSCloud.Session.get("admin")) {
        let modal = document.querySelector("#myModal");
        let btn = document.querySelector("#myBtn");
        let span = document.querySelector(".close");
        let form = document.querySelector(".project-form");

        let countUsers = FYSCloud.API.queryDatabase("SELECT COUNT(*) AS numberOfUsers FROM user");
        let countMessages = FYSCloud.API.queryDatabase("SELECT COUNT(*) AS messages FROM contact_form");
        let projects = FYSCloud.API.queryDatabase("SELECT * FROM project");

        countUsers.then(
            function (data) {
                document.querySelector(".total_users").innerHTML = data[0]["numberOfUsers"];
            }
        );

        countMessages.then(
            function (data) {
                document.querySelector(".total_messages").innerHTML = data[0]["messages"];
            }
        );

        btn.onclick = function () {
            modal.style.display = "block";
        }

        span.onclick = function () {
            modal.style.display = "none";
        }

        window.onclick = function (event) {
            if (event.target === modal) {
                modal.style.display = "none";
            }
        }

        form.onsubmit = function (e) {
            e.preventDefault();

            const formData = new FormData(e.target);
            const formProps = Object.fromEntries(formData);

            FYSCloud.API.queryDatabase("INSERT INTO project (title, description) VALUES (?, ?)", [formProps["title"],
                formProps["description"]]);

            handle(formProps["title"], formProps["description"]);
            modal.style.display = "none";
        }

        projects.then(
            function (data) {
                data.forEach(message => {
                    handle(message["title"], message["description"])
                });
            }
        )

        function handle(title, description) {
            let item = document.createElement("li");
            let paragraph = document.createElement("p");
            let article = document.createElement("article");
            let x = document.createElement("img")
            x.id = FYSCloud.Session.get("userId");
            x.className = "delete-btn";
            x.src = "assets/img/close.png";

            x.addEventListener("click", function (e) {
                FYSCloud.API.queryDatabase("DELETE FROM project WHERE condition;");
            })

            paragraph.innerHTML = title;
            article.className = "project-description";
            article.innerHTML = description;
            article.append(x);

            item.appendChild(paragraph);
            item.appendChild(article);

            document.querySelector(".project-list").appendChild(item);
        }
    } else {
        location.href = "404.html";
    }
})
