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


document.addEventListener("DOMContentLoaded", function () {

// initializeSearchbar();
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

    /**kaart uit database halen*/
    FYSCloud.API.queryDatabase(
        "SELECT * FROM user"
    ).then(function (data) {
        data.forEach(element => {
            handleData(element);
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
            /* getCheckBoxData(element);*/
        });
    }).catch(function (reason) {
        console.log(reason);
    });





    function handleData(data) {

        /**
         * for loop gecreerd om te laten zien alsof ik meer kaarten heb
         * */


        for (let i = 0; i < 1; i++) {


            FYSCloud.Utils.fetchAndParseHtml("assets/templates/cardTemplate.html")
                .then(function (xhtml) {


                    const template = xhtml[0];

                    //template informatie gecreerd
                    template.querySelector(".a").value = data["profile_picture"];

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


                    let btnProfile = template.querySelector('.btn-profile');


                    /**
                     * Vriendschapsverzoeksturen
                     * */
                    const sessionId = FYSCloud.Session.get('userId');
                    console.log(sessionId);



                    let btnFriendReq = template.querySelector('#btn-profile-vriend');

                    btnFriendReq.addEventListener("click", function () {

                        FYSCloud.API.queryDatabase(
                            "INSERT INTO friend_request (from_request_id,to_request_id,accepted) VALUES (?,?,?)", [sessionId, data.id, 0])
                            .then(function (data) {
                                data.forEach(element => {
                                    console.log(element);

                                });
                            }).catch(function (reason) {
                            console.log(reason);
                        });
                        FYSCloud.Utils.fetchAndParseHtml("assets/templates/verzoekenTemplate.html").then(function (xhtml) {


                            const xtemplate = xhtml[0];

                            //template informatie gecreerd
                            xtemplate.querySelector("#verzoekImage").src = data["profile_picture"];
                            xtemplate.querySelector(".name").innerHTML = data["name"] + " " + data["last_name"];



                            document.querySelector(".modal-content").appendChild(xtemplate);

                        })
                           });







                  /*  const btnFriend = template.querySelector("#btn-profile-vriend")
                    btnFriend.addEventListener("click", function(){
                        FYSCloud.API.queryDatabase("INSERT INTO friend_request (from_request_id, to_request_id, accepted) VALUES (?,?,?)",[userId, data.id, 0])
                            .then(function (data1){
                                console.log(data1)
                            }).catch(function (reason1){
                            console.log(reason1)
                        })
                    });

                    let userId = FYSCloud.Session.get("userId")
                    console.log(userId)*/




                        btnProfile.addEventListener("click", function () {

                            FYSCloud.URL.redirect("profiel_match.html", {
                                id: data.id
                            });
                        });

                        /* let btnFriend1 = template.querySelector('.btn-profile-vriend');
                         btnFriend1.addEventListener("click",function (){
                             FYSCloud.Utils.fetchAndParseHtml("assets/templates/verzoekenTemplate.html")


                         })*/

                })
        }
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
