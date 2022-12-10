const arrayOfInteresses = [];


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
                "SELECT * FROM user WHERE name like ? ", [`${name}%`]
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


    document.querySelector("#unchecked-checkbox1").addEventListener("click", () => {
        //reset kaarten
        document.querySelector('#searchFilter').addEventListener('click', unitiliazeCheckbox)

function unitiliazeCheckbox(e) {
    e.preventDefault()
    let checkbox = document.getElementById('unchecked-checkbox1').checked

    FYSCloud.API.queryDatabase(
        "SELECT * FROM user"
    ).then(function (data) {

        data.forEach(element => {
            handleData(element);

        });
    }).catch(function (reason) {
        console.log(reason);
    });
}})



    /*document.querySelector("#template-checkox").addEventListener("click", () => {
        //reset kaarten
        document.querySelector('#btn-search').addEventListener('click', initializeCheckbox)*/

     /*   function initializeCheckbox(e) {
            e.preventDefault()
            FYSCloud.API.queryDatabase(
                "SELECT * ALL FROM user ", [`${interest1}%`], [`${interest2}%`], [`${interest3}%`], [`${interest4}%`]
            ).then(function (data) {

                data.forEach(element => {
                    handleData(element);

                });
            }).catch(function (reason) {
                console.log(reason);
            });
        }
    })*/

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


        function handleData(data) {

            /**
             * for loop gecreerd om te laten zien alsof ik meer kaarten heb
             * */

            for (let i = 0; i < 1; i++) {

                FYSCloud.Utils.fetchAndParseHtml("assets/templates/cardTemplate.html")
                    .then(function (xhtml) {

                        const template = xhtml[0];

                        //template informatie gecreerd
                        template.querySelector(".img").src = data["image"];
                        template.querySelector(".name").innerHTML = data["name"] + " " + data["last_name"];
                        template.querySelector(".locatie").innerHTML = data["state"];
                        template.querySelector(".Introduction").innerHTML = "Interesses: " + data["interest_one"] + ", "
                            + data["interest_two"] + ", " + data["interest_three"] /*+ ", " + data["interest4"];*/

                        /**
                         *  datum berekend en in template gezet
                         * */

                        const date = new Date(data["birth"]);
                        const today = new Date();
                        const yearOld = today.getFullYear() - date.getFullYear();
                        template.querySelector('#leeftijd').innerHTML = `${yearOld} jaar oud`;

                        document.querySelector(".grid-container").appendChild(template);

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

                    template.querySelector(".interestText").innerHTML = data1["name"];
                    document.querySelector(".checkboxAlle").appendChild(template);
                    template.addEventListener("click", (e) => {
                        arrayOfInteresses.push(data1['name']);


                    })
                })

                .catch((err) => {
                    console.error(err);
                })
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

        /**
         * Zorgen dat je persee iets
         * moet typen bij zoek namen
         * */

        function validateForm() {
            let x = document.forms["myForm"]["search-item"].value;
            if (x == "") {
                alert("Je moet een naam opschrijven voordat je op zoeknamen knop drukt");
                return false;
            }
        }

        document.querySelector("#btn-profile-vriend").addEventListener("click", () => {
            //reset kaarten
        })
    })

    function openForm() {
        document.getElementById("popupForm").style.display = "block";
    }

    function closeForm() {
        document.getElementById("popupForm").style.display = "none";
    }


