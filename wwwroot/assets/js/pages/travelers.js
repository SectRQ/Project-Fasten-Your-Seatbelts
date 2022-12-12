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
            var notifications = document.getElementById("notification-area").getElementsByClassName("notification");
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


/*

let current_page = 1;
let records_per_page = 3;

let objJson = [
    { adName: "AdName 1"},
    { adName: "AdName 2"},
    { adName: "AdName 3"},
    { adName: "AdName 4"},
    { adName: "AdName 5"},
    { adName: "AdName 6"},
    { adName: "AdName 7"},
    { adName: "AdName 8"},
    { adName: "AdName 9"},
    { adName: "AdName 10"}]; // Can be obtained from another source, such as your objJson variable

function prevPage()
{
    if (current_page > 1) {
        current_page--;
        changePage(current_page);
    }
}

function nextPage()
{
    if (current_page < numPages()) {
        current_page++;
        changePage(current_page);
    }
}

function changePage(page)
{
    let btn_next = document.getElementById("btn_next");
    let btn_prev = document.getElementById("btn_prev");
    let listing_table = document.getElementById("listingTable");
    let page_span = document.getElementById("page");

    // Validate page
    if (page < 1) page = 1;
    if (page > numPages()) page = numPages();

    listing_table.innerHTML = "";

    for (let i = (page-1) * records_per_page; i < (page * records_per_page) && i < objJson.length; i++) {
        listing_table.innerHTML += objJson[i].adName + "<br>";
    }
    page_span.innerHTML = page + "/" + numPages();

    if (page == 1) {
        btn_prev.style.visibility = "hidden";
    } else {
        btn_prev.style.visibility = "visible";
    }

    if (page == numPages()) {
        btn_next.style.visibility = "hidden";
    } else {
        btn_next.style.visibility = "visible";
    }
}

function numPages()
{
    return Math.ceil(objJson.length / records_per_page);
}

window.onload = function() {
    changePage(1);
};




*/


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

   /* let form = document.getElementById("#yourformname1"),
        inputs = form.getElementsByClassName(".unchekcedcheckbox"),
        arr = [];

    for (let i = 0, max = inputs.length; i < max; i += 1) {
        // Take only those inputs which are checkbox
        if (inputs[i].type === "checkbox" && inputs[i].checked) {
            arr.push(inputs[i].value);
        }
    }
*/
    document.querySelector(".unchekcedcheckbox").addEventListener("click", () => {
        //reset kaarten
        document.querySelector('#btn-search').addEventListener('click', initializeCheckbox)

        function initializeCheckbox(e) {
            e.preventDefault()
            let checkoxes=document.getElementsByClassName()
            let checkbox = document.getElementById('unchecked-checkbox1').value
            FYSCloud.API.queryDatabase(
                "SELECT * FROM user WHERE interest_one = ?", [`${checkbox}%`,
                    [`${interest_one}%`],[`${name}%`], [`${checkbox}%`]]
            ).then(function (data) {

                data.forEach(element => {
                    handleData(element);
                    data = arrayOfInteresses;
                    console.log(data);
                    console.log("before");
                    console.log(element);
                    console.log("abc");

                });
            }).catch(function (reason) {
                console.log(reason);
            });
        }
    })
    /*
        document.querySelector("#unchecked-checkbox1").addEventListener("click", () => {
            //reset kaarten
            document.querySelector('#searchFilter').addEventListener('click', unitiliazeCheckbox)

    function unitiliazeCheckbox(e) {
        e.preventDefault()
        let checkbox = document.getElementById('unchecked-checkbox1').value
        if(checkbox==checked)

        FYSCloud.API.queryDatabase(
            "SELECT * FROM user"
        ).then(function (data) {

            data.forEach(element => {
                handleData(element);

            });
        }).catch(function (reason) {
            console.log(reason);
        });
    }})*/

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

    /**
     *  maandag
     * */

    /*const btn = document.querySelector('#searchFilter');
    btn.addEventListener('click', (event) => {
        // ...
        let checkboxes = document.querySelectorAll('#unchecked-checkbox1:checked');

        let values = [];
        checkboxes.forEach((checkbox) => {
            values.push(checkbox.value);
            console.log(values);
        });

        alert(values);
    });*/


    function handleData(data) {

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

    // function validateForm() {
    //     let x = document.forms["myForm"]["search-item"].value;
    //     if (x == "") {
    //         alert("Je moet een naam opschrijven voordat je op zoeknamen knop drukt");
    //         return false;
    //     }
    // }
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


})
/*

function openForm() {
    document.getElementById("popupForm").style.display = "block";
}

function closeForm() {
    document.getElementById("popupForm").style.display = "none";
}
*/




