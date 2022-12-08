let current_page = 1;
let records_per_page = 6;
let objJson = [];

let getUsersFromDB = FYSCloud.API.queryDatabase("SELECT * FROM user");
let fetchUserCardTemplate = FYSCloud.Utils.fetchAndParseHtml("assets/templates/cardTemplate.html");

fetchUserCardTemplate.then(
    async function (xhtml) {
        let myPromise = new Promise(function (resolve, reject) {
            getUsersFromDB.then(
                function (users) {
                    users.forEach((user) => {
                        objJson.push({adName: fetchUserCard(user, xhtml)});
                    })

                    let nextBtn = document.querySelector("#btn_next");
                    let prevBtn = document.querySelector("#btn_prev");
                    changePage(current_page);

                    prevBtn.addEventListener("click", function () {
                        if (current_page > 1) {
                            current_page--;
                            changePage(current_page);
                        }
                    })

                    nextBtn.addEventListener("click", function () {
                        if (current_page < numPages()) {
                            current_page++;
                            changePage(current_page);
                        }
                    })

                    function changePage(page) {
                        let listing_table = document.querySelector("#grid-container");
                        let page_span = document.querySelector("#page");

                        if (page < 1) page = 1;
                        if (page > numPages()) page = numPages();

                        listing_table.innerHTML = "";

                        for (let i = (page - 1) * records_per_page; i < (page * records_per_page) && i < objJson.length; i++) {
                            listing_table.innerHTML += objJson[i].adName;
                        }

                        console.log(objJson[0].adName);
                        page_span.innerHTML = page + "/" + numPages();

                        if (page === 1) {
                            prevBtn.style.visibility = "hidden";
                        } else {
                            prevBtn.style.visibility = "visible";
                        }

                        if (page === numPages()) {
                            nextBtn.style.visibility = "hidden";
                        } else {
                            nextBtn.style.visibility = "visible";
                        }
                    }

                    function numPages() {
                        return Math.ceil(objJson.length / records_per_page);
                    }
                }
            )
        });

        await myPromise;
    },
    function (error) {
        console.log(error);
    }
)

function fetchUserCard(user, xhtml) {
    const template = xhtml[0];
    const date = new Date(user["birth"]);
    const today = new Date();
    const yearOld = today.getFullYear() - date.getFullYear();

    template.querySelector(".img").src = user["image"];
    template.querySelector(".name").innerHTML = user["name"] + ", " + user["last_name"];
    template.querySelector(".locatie").innerHTML = user["state"];
    template.querySelector(".Introduction").innerHTML = "Interesses: " + user["interest1"] + ", " + user["interest2"] + ", " +
        user["interest3"] + ", " + user["interest4"];
    template.querySelector('#leeftijd').innerHTML = `${yearOld} jaar oud`;

    return template.outerHTML;
}
