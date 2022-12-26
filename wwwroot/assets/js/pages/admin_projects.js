document.addEventListener("DOMContentLoaded", function () {
    let modal = document.querySelector("#myModal");
    let btn = document.querySelector("#myBtn");
    let span = document.querySelector(".close");
    let form = document.querySelector(".project-form");
    let projects = FYSCloud.API.queryDatabase("SELECT * FROM project");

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
                handle(message["title"], message["description"], message["project_id"], message["created_at"])
            });
        }
    )

    function handle(title, description, id, createdAt) {
        let formattedDate = new Date(createdAt).toLocaleString("nl-NL", { timeZone: 'UTC' });
        let item = document.createElement("li");
        let paragraph = document.createElement("p");
        let article = document.createElement("article");
        let x = document.createElement("img")

        x.id = id;
        x.className = "delete-btn";
        x.src = "assets/img/close.png";

        x.addEventListener("click", function (e) {
            FYSCloud.API.queryDatabase("DELETE FROM project WHERE project_id = ?", [id]);
            x.parentElement.parentElement.remove();
        })

        paragraph.innerHTML = title + " - " + formattedDate;
        article.className = "project-description";
        article.innerHTML = description;
        article.append(x);

        item.appendChild(paragraph);
        item.appendChild(article);

        document.querySelector(".project-list").appendChild(item);
    }
})
