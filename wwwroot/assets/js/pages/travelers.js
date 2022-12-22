const arrayOfInteresses = [];

function notify(type, message) {
    (() => {
        let n = document.createElement("div");
        let id = Math.random().toString(36).substr(2, 10);
        n.setAttribute("id", id);
        n.classList.add("notification", type);
        n.innerText = message;
        document.getElementById("notification-area").appendChild(n);
        setTimeout(() => {
            let notifications = document.getElementById("notification-area").getElementsByClassName("notification");
            for (let i = 0; i < notifications.length; i++) {
                if (notifications[i].getAttribute("id") == id) {
                    notifications[i].remove();
                    break;
                }
            }
        }, 5000);
    })();
}

function notifySuccess() {
    notify("success", "Uw vriendschapsverzoek is succesvol verzonden");
}


/**
 * Dom aangemaakt
 * */
document.addEventListener("DOMContentLoaded", function () {


    /**
     * Zorgen dat je op namen kan zoeken
     * */
    document.querySelector("#search-item").addEventListener("click", () => {
        //reset kaarten
        document.querySelector('#btn-search').addEventListener('click', initializeSearchbar)


        function initializeSearchbar(e) {
            e.preventDefault()
            let name = document.getElementById('search-item').value
            FYSCloud.API.queryDatabase(
                "SELECT * FROM user WHERE name like ? || last_name like ?", [`${name}%`, [`${name}%`]]
            ).then(function (data) {
                console.log(data)
                data.forEach(element => {
                    searchNames(element);
                });
            }).catch(function (reason) {
                console.log(reason);
            });
        }
    });


    /*
       let count= FYSCloud.API.queryDatabase( "SELECT COUNT(id) FROM user");
    */


    /**kaart uit database halen*/
    FYSCloud.API.queryDatabase(
        "SELECT * FROM user"
    ).then(function (data) {
        data.forEach(element => {
            handleData(element);
            /* if(userId){
                 let card=template.querySelector('.card')
                 card.style.display="none"
             }*/
        });
    }).catch(function (reason) {
        console.log(reason);
    });

    /**checkbox interesses uit database halen*/
    FYSCloud.API.queryDatabase(
        "SELECT * FROM interest"
    ).then(function (data) {
        data.forEach(element => {
            console.log(element);
            getInterestCheckboxData(element);
        });
    }).catch(function (reason) {
        console.log(reason);
    });


    FYSCloud.API.queryDatabase(
        "SELECT COUNT(id) FROM user"
    ).then(function (data) {
        data.forEach(element => {
            handleCount(element);
        });
    }).catch(function (reason) {
        console.log(reason);
    });



    function handleCount(data) {
        FYSCloud.Utils.fetchAndParseHtml("assets/templates/countTemplate.html")
            .then(function (xhtml) {


                const template = xhtml[0];

                /**
                 *  template informatie gecreerd
                 */

                template.querySelector(".countNummers").innerHTML = "Totaal aantal Corwithme gebruikers: "+data["COUNT(id)"];

                document.querySelector(".count-container").appendChild(template);


            })
    }
    let userId = FYSCloud.Session.get("userId");
    let btnNames = document.querySelector('.btn-search');


    /**
     * Zorgen dat je data voor de kaarten uit database haalt
     * */

    function handleData(data) {

        FYSCloud.Utils.fetchAndParseHtml("assets/templates/cardTemplate.html")
            .then(function (xhtml) {


                const template = xhtml[0];

                /**
                 *  template informatie gecreerd
                 */

                template.querySelector("#img").src = data["profile_picture"];
                template.querySelector(".name").innerHTML = data["name"] + " " + data["last_name"];
                template.querySelector(".locatie").innerHTML = data["state"];
                template.querySelector(".Introduction").innerHTML = "Interesses: " + data["interest_one"] + ", "
                    + data["interest_two"] + ", " + data["interest_three"]

                /**
                 *  datum berekend en in template gezet
                 * */

                const date = new Date(data["birth"]);
                const today = new Date();
                const yearOld = today.getFullYear() - date.getFullYear();
                template.querySelector('#leeftijd').innerHTML = `${yearOld} jaar oud`;


                document.querySelector(".grid-container").appendChild(template);
                /*
                                let card1=template.querySelector('.card');
                               let i=FYSCloud.Utils.parseHtml(card1);
                               console.log(i);*/

                let btnProfile = template.querySelector('.btn-profile');


               /* if(userId){
                    let card=template.querySelector('.card')
                    card.style.display="none"
                }*/
                /**
                 * Zorgen dat vriendschapsinformatie in database komt
                 * */

                const btnFriend = template.querySelector("#btn-profile-vriend")
                btnFriend.addEventListener("click", function () {
                    FYSCloud.API.queryDatabase("INSERT INTO friend_request (from_request_id, to_request_id, accepted) VALUES (?,?,?)", [userId, data.id, 0])
                        .then(function (data1) {
                        }).catch(function (reason1) {
                    })
                });


                if (userId) {
                    btnProfile.addEventListener("click", function () {

                        FYSCloud.URL.redirect("profiel_match.html", {
                            id: data.id
                        });
                    });
                }
                if (!userId) {
                    btnFriend.style.display = "none"
                }
                if (!userId) {
                    btnProfile.addEventListener("click", function () {
                        alert("u bent niet ingelogd")
                    })
                }

                if(userId === data.id){
                   template.style.display="none"
                }
            })
    }

    if (!userId) {
        let btnCheckbox = document.querySelector('.btn-submit');
        btnCheckbox.addEventListener('click', function () {
            alert("U bent nog niet aangemeld/ingelogd")
        })
    }
    if (!userId) {
        let btnSearchNames = document.querySelector('.btn-search');
        btnSearchNames.addEventListener('click', function () {
            alert("U bent nog niet aangemeld/ingelogd")
        })
    }


    /**
     * checkboxen uit database halen
     */

    function getInterestCheckboxData(data1) {

        FYSCloud.Utils.fetchAndParseHtml("assets/templates/checkboxTemplate.html")
            .then(function (xhtml) {
                const template = xhtml[0];

                const at = template.querySelector(".interestText").innerHTML = data1["name"];
                template.querySelector(".unchekcedcheckbox").value = at;
                document.querySelector(".checkboxAlle").appendChild(template);
                template.addEventListener("click", (e) => {
                    arrayOfInteresses.push(data1['name']);
                })
            })
            .catch((err) => {
                console.error(err);
            })
        /**
         * Gezorgd dat de radio boxen werken
         * */

        const btn = document.querySelector('.btn-submit');
        btn.addEventListener('click', (event) => {
            let checkboxes = document.querySelectorAll('#unchecked-checkbox1:checked');
            let values = [];
            checkboxes.forEach((checkbox) => {
                values.push(checkbox.value);
            });

            let xs = document.getElementsByClassName('card');

            for (i = 0; i < xs.length; i++) {
                let interest = xs[i].getElementsByClassName('Introduction')[0];
                if (!interest) continue;
                if (!interest.innerHTML.includes(values)) {
                    xs[i].style.display = "none";
                } else {
                    xs[i].style.display = "block";
                }
            }
        });
    }

    /**
     * zoek namen functie word aangemaakt
     * */
    function searchNames() {

        let input = document.getElementById('search-item').value
        input = input.toLowerCase();


        let x = document.getElementsByClassName('card');

        for (i = 0; i < x.length; i++) {
            if (!x[i].innerHTML.toLowerCase().includes(input)) {
                x[i].style.display = "none";

            } else {
                x[i].style.display = "block";
            }
        }
    }


})
