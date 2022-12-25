document.addEventListener("DOMContentLoaded", function () {
    document.querySelector("#filter").addEventListener("submit", function (e) {
        e.preventDefault();

        let travel_country = document.querySelector("#travel_country").value;
        location.href = `https://www.corendon.nl/${travel_country}`;
    })

    FYSCloud.API.queryDatabase(
        "SELECT name, image FROM interest WHERE trending = 1 LIMIT 4"
    ).then(function (data) {
        console.log(data);
        data.forEach(element => {
            handleData(element, 1);
        });
    }).catch(function (reason) {
        console.log(reason);
    });

    FYSCloud.API.queryDatabase(
        "SELECT name, last_name, state, profile_picture FROM user ORDER BY created_at DESC LIMIT 4"
    ).then(function (data) {
        data.forEach(element => {
            console.log(data);
            handleData(element, 2);
        });
    })
});

function handleData(data, type) {
    if (type === 1) {
        FYSCloud.Utils.fetchAndParseHtml("assets/templates/interestTemplate.html")
            .then(function (xhtml) {
                const template = xhtml[0];
                template.setAttribute("href", "#");
                template.querySelector(".interest-img").src = `https://is106-4.fys.cloud/uploads/${data["image"]}`;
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
                template.querySelector(".traveler-img").src = data["profile_picture"];
                template.querySelector(".traveler-name").innerHTML = `${data["name"]} ${data["last_name"]}`;
                template.querySelector(".traveler-province").innerHTML = data["state"];
                document.querySelector(".travelers-container").appendChild(template);
            })
    }
}
