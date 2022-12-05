document.addEventListener("DOMContentLoaded", function () {
    FYSCloud.API.queryDatabase(
        "SELECT * FROM interest WHERE popular = 1 LIMIT 4"
    ).then(function (data) {
        data.forEach(element => {
            handleData(element, 1);
        });
    }).catch(function (reason) {
        console.log(reason);
    });

    FYSCloud.API.queryDatabase(
        "SELECT * FROM user ORDER BY created_at DESC LIMIT 4"
    ).then(function (data) {
        data.forEach(element => {
            console.log(element);
            handleData(element, 2);
        });
    }).catch(function (reason) {
        console.log(reason);
    });
});

function handleData(data, type) {
    if (type === 1) {
        FYSCloud.Utils.fetchAndParseHtml("assets/templates/interestTemplate.html")
            .then(function (xhtml) {
                const template = xhtml[0];
                template.setAttribute("href", "#");
                template.querySelector(".interest-img").src = `assets/img/${data["image"]}`;
                template.querySelector(".interest-img").alt = data["name"];
                template.querySelector(".interest-text").innerHTML = data["name"];
                document.querySelector(".interests-container").appendChild(template);
            });
    }

    if (type === 2) {
        FYSCloud.Utils.fetchAndParseHtml("assets/templates/miniCardTemplate.html")
            .then(function (xhtml) {
                const template = xhtml[0];
                template.setAttribute("href", "#");
                template.querySelector(".traveler-img").src = `assets/img/${data["image"]}`;
                template.querySelector(".traveler-name").innerHTML = `${data["name"]} ${data["last_name"]}`;
                template.querySelector(".traveler-province").innerHTML = data["state"];
                document.querySelector(".travelers-container").appendChild(template);
            })
    }
}
