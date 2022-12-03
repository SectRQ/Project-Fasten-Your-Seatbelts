const arrayOfInteresses = [];
let arrayOfPersonen = [];

document.addEventListener("DOMContentLoaded", function () {


    const searchInput = document.getElementById("search-item");
    // store name elements in array-like object
    const namesFromDOM = document.getElementsByClassName("card");
    const namesFromDOM1 = document.getElementsByClassName("nam1");

    // listen for user events
    searchInput.addEventListener("keyup", (event) => {
        const {value} = event.target;

        // get user search input converted to lowercase
        const searchQuery = value.toLowerCase();

        for (const nameElement of namesFromDOM) {
            // store name text and convert to lowercase
            let name = nameElement.textContent.toLowerCase();

            // compare current name to search input
            if (name.includes(searchQuery)) {
                // found name matching search, display it
                nameElement.style.display = "block"
            } else {
                // no match, don't display name

                nameElement.style.display = "none";
            }
        }
    });
    //const totalcards = document.querySelector("#grid-container");*/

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

    /**kaart uit database halen*/
    FYSCloud.API.queryDatabase(
        "SELECT * FROM user"
    ).then(function (data) {
        //arrayOfPersonen=data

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
            console.log(element)
            getInterestCheckboxData(element);
        });
    }).catch(function (reason) {
        console.log(reason);
    });

    /**naam krijgen uit database*/
    /*  FYSCloud.API.queryDatabase(
          "SELECT * FROM user WHERE name = ?"
      ).then(function (data) {
          data.forEach(element => {
              search_names(element);
          });
      }).catch(function (reason) {
          console.log(reason);
      });*/


    /**
     * email sturen vriendschapsverzoek
     */
    /*  FYSCloud.API.queryDatabase(
          "SELECT * FROM user WHERE email"
      ).then(function (data) {
          data.forEach(element => {
              sendEmail(element);
          });
      }).catch(function (reason) {
          console.log(reason);
      });*/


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
                template.querySelector(".name").innerHTML = data["name"] + ", " + data["last_name"];
                template.querySelector(".locatie").innerHTML = data["state"];
                template.querySelector(".Introduction").innerHTML = "Interesses: " + data["interest1"] + ", " + data["interest2"] + ", " +
                    data["interest3"] + ", " + data["interest4"];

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

/*
function search_names() {
    let input = document.getElementById('search-item').value
    input = input.toLowerCase();

    let x = document.getElementsByClassName('card');

    for (i = 0; i < x.length; i++) {
        if (!x[i].innerHTML.toLowerCase().includes(input)) {
            x[i].style.display = "none";
        } else {
            x[i].style.display = "list-item";
        }
    }
}*/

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


/*

var current_page = 1;
var records_per_page = 3;

let personen = [


    /!*{ adName: "AdName 1"},
    { adName: "AdName 2"},
    { adName: "AdName 3"},
    { adName: "AdName 4"},
    { adName: "AdName 5"},
    { adName: "AdName 6"},
    { adName: "AdName 7"},
    { adName: "AdName 8"},
    { adName: "AdName 9"},
    { adName: "AdName 10"}*!/
]; // Can be obtained from another source, such as your objJson variable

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
    var btn_next = document.getElementById("btn_next");
    var btn_prev = document.getElementById("btn_prev");
    var listing_table = document.getElementById("listingTable");
    var page_span = document.getElementById("page");

    // Validate page
    if (page < 1) page = 1;
    if (page > numPages()) page = numPages();

    listing_table.innerHTML = "";

    for (var i = (page-1) * records_per_page; i < (page * records_per_page) && i < objJson.length; i++) {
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


/**
 * Code hieronder werkt nog niet
 * *!/

 /!**
 * werkt nog niet
 *!/

 function changebtnname() {
    const btnFriend = document.getElementById("#btn-profile-vriends");
    if (btnFriend) {
        btnFriend.addEventListener('click', () => {
            console.log('btn clicked');
        });
    }

    btnFriend?.addEventListener('click', () => {
        console.log('btn clicked');
    });
}














 /!**
 * Werkt nog niet
 * *!/

 function sendEmail() {

    const btnFriend = document.getElementById("#btn-profile-vriends");
    if (btnFriend) {
        btnFriend.addEventListener('click', () => {

        });
    }

    const email = document.querySelector("#email").value;
    const naam = document.querySelector("#firstName").value;

    FYSCloud.API.sendEmail({
        from: {
            name: "CorWithMe",
            address: "group@fys.cloud"
        },
        to: [
            {
                name: naam,
                address: email,
            }
        ],
        subject: "Just a test!",
        html: "<h1>Hallo beste bezoeker</h1><p>We sturen deze mail, omdat je een vriendschapsverzoek hebt gekregen. Check uw profiel! :)</p>"
    }).then(function (data) {
        console.log(data);
    }).catch(function (reason) {
        console.log(reason);
    });
}
 */


/*
let current_page = 1;
let records_per_page = 3;

let objJson = [
    {

        adName: FYSCloud.Utils.fetchAndParseHtml("assets/templates/cardTemplate.html")
    },

]; // Can be obtained from another source, such as your objJson variable

function prevPage() {
    if (current_page > 1) {
        current_page--;
        changePage(current_page);
    }
}

function nextPage() {
    if (current_page < numPages()) {
        current_page++;
        changePage(current_page);
    }
}

function changePage(page) {
    let btn_next = document.getElementById("btn_next");
    let btn_prev = document.getElementById("btn_prev");
    let listing_table = document.getElementById("listingTable");
    let page_span = document.getElementById("page");

    // Validate page
    if (page < 1) page = 1;
    if (page > numPages()) page = numPages();

    listing_table.innerHTML = "";

    for (let i = (page - 1) * records_per_page; i < (page * records_per_page) && i < objJson.length; i++) {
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

function numPages() {
    return Math.ceil(objJson.length / records_per_page);
}

window.onload = function () {
    changePage(1);
};

*/

/*
//nog niet klaar
function sendEmail() {
    FYSCLoud.API.sendEmail("INSERT ")

    var from=


    from: {
        name: "CorWithMe",
            address: "group@fys.cloud"
    },
    to: [
        {
            name: naam,
            address: email,
        }
    ],
}*/


// const template = document.querySelector("#matchTemplate").innerHTML;
//     const matchTemplate = FYSCloud.Utils.parseHtml(template)[0];
//
//     matchTemplate.querySelector(".name").innerHTML = data["name"];
// matchTemplate.querySelector(".locatie").innerHTML = data["location"];
// matchTemplate.querySelector(".leeftijd").innerHTML = data["date_of_birth"];
// matchTemplate.querySelector(".Introduction").innerHTML = data["interest1"] + ", " + data["interest2"] + ", " +
//     data["interest3"] + ", " + data["interest4"];

// document.querySelector(".grid-container").appendChild(matchTemplate);


// function createCard(elementment) {
//     FYSCloud.Utils.fetchAndParseHtml("assets/templates/cardTemplate.html")
//         .then(function (data) {
//             console.log(data[0].outerHTML);
// const template = data[0];
// const match = element[0];
// const date = new Date(element["date_of_birth"]);
// const today = new Date();
// console.log(date);
//
// const yearOld = today.getFullYear() - date.getFullYear();
//
// template.querySelector("#namen").innerHTML = match.name;
// template.querySelector('#locatie').innerHTML = match.location;
// template.querySelector('#leeftijd').innerHTML = `${yearOld} jaar oud`;
// template.querySelector('#introduction').innerHTML = match.interest1;
// template.querySelector('#introduction').innerHTML = match.interest2;
// document.querySelector(".matches").appendChild(template);

// })
// }


// const supportsTemplate = function () {
//     //create a template element and make sure it has a 'content' property
//     return 'content' in document.createElement('template');
// }

// document.addEventListener('DOMContentLoaded', async function () {
//
//     try {
//         const sqlData = await FYSCloud.API.queryDatabase("SELECT * FROM  fys_is106_4_local.traveler;");
//         handleData(sqlData);
//     } catch (reason) {
//         console.log(reason);
//     }


//Get the same accommodations again, but this time from a local JSON-file.

/* try {
     const jsonData = await FYSCloud.Utils.fetchJson("data/ fys_is106_4_local.traveler;.json");

     handleData(jsonData);
 } catch (reason) {
     console.log(reason);
 }
*/
// function handleData(travelers) {
//     console.log(travelers);
//     FYSCloud.Utils.fetchAndParseHtml("assets/templates/cardTemplate.html")
//         .then(function (data) {
//             const template = data[0];
//             const match = travelers[0];
//
//             const date = new Date(match.date_of_birth);
//             const today = new Date();
//
//             const yearOld = today.getFullYear() - date.getFullYear();
//
//             template.querySelector("#namen").innerHTML = match.name;
//             template.querySelector('#locatie').innerHTML = match.location;
//             template.querySelector('#leeftijd').innerHTML = `${yearOld} jaar oud`;
//             template.querySelector('#introduction').innerHTML = match.interest1;
//             template.querySelector('#introduction').innerHTML = match.interest2;
//             document.querySelector(".matches").appendChild(template);
//
//         })

// const match = data[i];
// template.dataset.id = match.id;

// if (supportsTemplate()) {
//
// let t1, t2, div1, div2, cln
// t1 = document.getElementById('grid-container');
// div1 = document.querySelector('.card');

/*for (let i = 0; i < 8; i++) {
    const template = FYSCloud.Utils.parseHtml(userTemplate)[0];

    t1.appendChild(template)

    console.log(template)


    const match = data[i];
    matchTemplate.dataset.id = match.id;

    template.querySelector(".namen").innerHTML = match.name;
    template.querySelector(".locatie").innerHTML = match.location;
    template.querySelector(".leeftijd").innerHTML = match.date_of_birth;
    template.querySelector(".datumalles").innerHTML = new Date(match.beschikbaarVanaf).toLocaleDateString();*/


/**
 * gecommend om de foutmeldingen weg te halen
 * */
/*   template.addEventListener("click", function () {
       const matchId = this.dataset.id;

       FYSCloud.URL.redirect("travelers.html", {
           id: matchId
       });
   });*/

/*
            document.querySelector(".matches").appendChild(matchTemplate);
*/

// }


// }


// })


/*
const init = function() {
    let t1, t2, div1, temp, div2, cln
    t1 = document.getElementById('grid-container');
    t2 = document.getElementById('target2');

    div1 = document.querySelector('.card');
    for (let i = 0; i < 8; i++) {
        t1.appendChild(div1.cloneNode(true));

    }
}
    document.addEventListener('DOMContentLoaded', init)
*/


/*

document.addEventListener("DOMContentLoaded", async function () {
    //Do a SQL-query to get all accommodations from the database
    try {
        const sqlData = await FYSCloud.API.queryDatabase("SELECT * FROM ");

        handleData(sqlData);
    } catch (reason) {
        console.log(reason);
    }

    //Get the same accommodations again, but this time from a local JSON-file.
    try {
        const jsonData = await FYSCloud.Utils.fetchJson("data/accommodations.json");

        handleData(jsonData);
    } catch (reason) {
        console.log(reason);

    }

    //Add each accommodation to the page using a template
    function handleData(data) {
        const template = document.querySelector("#matchTemplate").innerHTML;

        for (let i = 0; i < data.length; i++) {
            const template1 = FYSCloud.Utils.parseHtml(template)[0];
            const match = data[i];

            template1.dataset.id = match.id;

            template1.querySelector(".namen").innerHTML = match.naam;
            template1.querySelector(".locatie").innerHTML = match.plaats;

            template1.querySelector(".date").innerHTML = new Date(match.beschikbaarVanaf).toLocaleDateString();
            template1.querySelector(".numberOfPersons").innerHTML = match.minimaalAantalPersonen;

            template1.addEventListener("click", function () {
                const matchId = this.dataset.id;

                FYSCloud.URL.redirect("match.html", {
                    id: matchId
                });
            });

            document.querySelector(".matches").appendChild(template1);
        }
    }
});
*/



