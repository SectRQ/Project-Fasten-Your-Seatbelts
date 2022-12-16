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


        /**minimum maximum budget aan benoemen**/

        document.querySelector("#searchFilter").addEventListener('click', function (e) {
            e.preventDefault();

            /**constanten gemaakt voor type numbers van minimum en maxmumun budget*/

            const minBudget = document.querySelector('#min').value;
            const maxBudget = document.querySelector('#max').value;

            console.log(arrayOfInteresses);

            let form = document.getElementById("form");

            function handleForm(event) {
                event.preventDefault();
            }

            form.addEventListener('btn-submit', handleForm);

            if (minBudget > maxBudget) {
                alert("Min budget moet kleiner zijn dan Max budget")
                return;
            }
        })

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

    /*FYSCloud.API.queryDatabase(
        "SELECT * FROM user " +
        "INNER JOIN interest i1 ON user.interest1= i1.name " +
        "INNER JOIN interest i2 ON user.interest2= i2.name " +
        "INNER JOIN interest i3 ON user.interest3= i3.name "
    ).then(function (data) {
        data.forEach(element => {
            console.log(element);
            getInterestCheckboxData(element);
        });
    }).catch(function (reason) {
        console.log(reason);
    });
*/


    function handleData(data) {

        /**
         * for loop gecreerd om te laten zien alsof ik meer kaarten heb
         * */

        /*
        * for loop gecreerd om te laten zien alsof ik meer kaarten heb
        */

        /*  for (let i = 0; i < 1; i++) {
              const match = data[i];
              template.dataset.id = match.id;

              FYSCloud.Utils.fetchAndParseHtml("assets/templates/cardTemplate.html")
                  .then(function (xhtml) {

                      const template = xhtml[0];

                      //template informatie gecreerd
                      template.querySelector("#img").src = data["profile_picture"];
                      template.querySelector(".name").innerHTML = data["name"] + " " + data["last_name"];
                      template.querySelector(".locatie").innerHTML = data["state"];
                      template.querySelector(".Introduction").innerHTML = "Interesses: " + data["interest_one"] + ", "
                          + data["interest_two"] + ", " + data["interest_three"] + ", " + data["interest4"];

                      /!*
                      *  datum berekend en in template gezet
                       *!/

                      const date = new Date(data["birth"]);
                      const today = new Date();
                      const yearOld = today.getFullYear() - date.getFullYear();
                      template.querySelector('#leeftijd').innerHTML = `${yearOld} jaar oud`;


const btnsub=document.querySelector('.bt')
                      template.addEventListener("click", function () {
                          const matchId = this.dataset.id;

                          FYSCloud.URL.redirect("profile.html", {
                              id: matchId
                          });
                      });

                      document.querySelector(".grid-container").appendChild(template);


                  })*/


        /**
         * for loop gecreerd om te laten zien alsof ik meer kaarten heb
         * */

        for (let i = 0; i < 1; i++) {


            FYSCloud.Utils.fetchAndParseHtml("assets/templates/cardTemplate.html")
                .then(function (xhtml) {




                    const template = xhtml[0];

                    //template informatie gecreerd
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

                    const btnProfile=template.querySelector('.btn-profile');

                    btnProfile.addEventListener("click", function () {

                        FYSCloud.URL.redirect("profiel_match.html", {
                            id: data.id
                        });
                    });

                })
        }


        /* for (let i = 0; i < 1; i++) {

             FYSCloud.Utils.fetchAndParseHtml("assets/templates/cardTemplate.html")
                 .then(function (xhtml) {

                     const template = xhtml[0];
                     const match = data[i];
                     template.dataset.id = match.id;

                     //template informatie gecreerd
                     template.querySelector("#img").src = data["profile_picture"];
                     template.querySelector(".name").innerHTML = data["name"] + " " + data["last_name"];
                     template.querySelector(".locatie").innerHTML = data["state"];
                     template.querySelector(".Introduction").innerHTML = "Interesses: " + data["interest_one"] + ", "
                         + data["interest_two"] + ", " + data["interest_three"] /+ ", " + data["interest4"];

                  /!*
                  * Datum berekend
                  * *!/

                     const date = new Date(data["birth"]);
                     const today = new Date();
                     const yearOld = today.getFullYear() - date.getFullYear();
                     template.querySelector('#leeftijd').innerHTML = `${yearOld} jaar oud`;



                     template.addEventListener("click", function () {
                         const matchId = this.dataset.id;

                         FYSCloud.URL.redirect("match.html", {
                             id: matchId
                         });
                     });




                     document.querySelector(".grid-container").appendChild(template);


                 })
         }
 */

    }


    /*  function handleData(data) {

          /!**
           * for loop gecreerd om te laten zien alsof ik meer kaarten heb
           * *!/

          for (let i = 0; i < 1; i++) {

              FYSCloud.Utils.fetchAndParseHtml("assets/templates/cardTemplate.html")
                  .then(function (xhtml) {

                      const template = xhtml[0];

                      //template informatie gecreerd
                      template.querySelector("#img").src = data["profile_picture"];
                      template.querySelector(".name").innerHTML = data["name"] + " " + data["last_name"];
                      template.querySelector(".locatie").innerHTML = data["state"];
                      template.querySelector(".Introduction").innerHTML = "Interesses: " + data["interest_one"] + ", "
                          + data["interest_two"] + ", " + data["interest_three"] /!*+ ", " + data["interest4"];*!/

                      /!**
                       *  datum berekend en in template gezet
                       * *!/

                      const date = new Date(data["birth"]);
                      const today = new Date();
                      const yearOld = today.getFullYear() - date.getFullYear();
                      template.querySelector('#leeftijd').innerHTML = `${yearOld} jaar oud`;

                      document.querySelector(".grid-container").appendChild(template);


                  })
          }
      }*/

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


        /* let btnFriend=document.querySelector('.btn-profile');
         btnFriend.addEventListener('click',(event)=> {

             id = FYSCloud.URL.queryString("id");
             console.log(id);

         })*/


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


    /*
        function validateForm() {
            let x = document.forms["myForm"]["search-item"].value;
            if (x == "") {
                alert("Je moet een naam opschrijven voordat je op zoeknamen knop drukt");
                return false;
            }
        }*/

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

    profielInzien();

    /* function visitPage(){
        window.location='http://www.example.com';
    }*/
})


/* function getCheckBoxData(e) {
     e.preventDefault();
     let checkbox = document.getElementById('unchecked-checkbox1').value
     FYSCloud.API.queryDatabase(
         "SELECT * FROM user INNER JOIN interest ON user.interest_one = interest.name",[`checkbox`]
     ).then(function (data) {
         data.forEach(element => {
             console.log(element);
             getInterestCheckboxData(element);
             getCheckBoxData(element);
         });
     }).catch(function (reason) {
         console.log(reason);
     });
 }*/


/**
 * Zorgen dat je persee iets
 * moet typen bij zoek namen
 * */

/* function validateForm() {
     let x = document.forms["myForm"]["search-item"].value;
     if (x == "") {
         alert("Je moet een naam opschrijven voordat je op zoeknamen knop drukt");
         return false;
     }
 }*/
/*

    document.querySelector("#btn-profile-vriend").addEventListener("click", () => {
        //reset kaarten
    })
*/


/*  let fetchUserCardTemplate = FYSCloud.Utils.fetchAndParseHtml("assets/templates/cardTemplate.html");
  let getUsers = FYSCloud.API.queryDatabase(
      "SELECT * FROM user"
  ).then(function (data) {

      data.forEach(element => {
          handleData(element);
          console.log(element);
      });
  }).catch(function (reason) {
      console.log(reason);
  });*/


/*

function openForm() {
    document.getElementById("popupForm").style.display = "block";
}

function closeForm() {
    document.getElementById("popupForm").style.display = "none";
}
*/


    function handeFriend(data){
        FYSCloud.Utils.fetchAndParseHtml("assets/templates/verzoekenTemplate.html")
            .then(function (xhtml) {

                const friendTemplate = xhtml[0];

                //template informatie gecreerd
                friendTemplate.querySelector("#img").src = data["profile_picture"];
                friendTemplate.querySelector(".name").innerHTML = data["name"] + " " + data["last_name"];
                friendTemplate.querySelector(".locatie").innerHTML = data["state"];
                friendTemplate.querySelector(".Introduction").innerHTML = "Interesses: " + data["interest_one"] + ", "
                    + data["interest_two"] + ", " + data["interest_three"]

                /**
                 *  datum berekend en in template gezet
                 * */

                const date = new Date(data["birth"]);
                const today = new Date();
                const yearOld = today.getFullYear() - date.getFullYear();
                template.querySelector('#leeftijd').innerHTML = `${yearOld} jaar oud`;


                template.addEventListener("click", function () {

                    FYSCloud.URL.redirect("profiel_match.html", {
                        id: data.id
                    });
                });


                document.querySelector(".grid-container").appendChild(template);


            })
    }




