window.onload = function () {
    FYSCloud.API.queryDatabase(
        "SELECT * FROM interest WHERE popular = 1"
    ).then(function (data) {
        const interests = document.querySelector(".interests-container");
        data.forEach(element => {
            console.log(element);
            const a = document.createElement("a");
            a.href = "travelers.html";

            a.innerHTML =
                `<article class="grid-item">
                    <figure>
                        <img src="assets/img/${element["image"]}" alt="">
                        <figcaption><b>${element["name"]}</b></figcaption>
                    </figure>
                </article>`;

            interests.appendChild(a);
        });
    }).catch(function (reason) {
        console.log(reason);
    });
};