document.addEventListener("DOMContentLoaded", function () {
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
        let textarea = document.createElement("textarea");

        paragraph.innerHTML = title;
        textarea.readOnly = true;
        textarea.className = "project-description";
        textarea.cols = 15;
        textarea.rows = 5;
        textarea.innerHTML = description;

        item.appendChild(paragraph);
        item.appendChild(textarea);

        document.querySelector(".project-list").appendChild(item);
    }
})
