// const supportsTemplate = function () {
//     //create a template element and make sure it has a 'content' property
//     return 'content' in document.createElement('template');
// }




document.addEventListener('DOMContentLoaded', async function () {

    try {
        const sqlData = await FYSCloud.API.queryDatabase("SELECT * FROM  fys_is106_4_local.traveler;");

        handleData(sqlData);
    } catch (reason) {
        console.log(reason);
    }


    //Get the same accommodations again, but this time from a local JSON-file.
    try {
        const jsonData = await FYSCloud.Utils.fetchJson("data/ fys_is106_4_local.traveler;.json");

        handleData(jsonData);
    } catch (reason) {
        console.log(reason);
    }

    async function handleData(data) {
        console.log(data)

        const userTemplate = document.querySelector("#template").innerHTML;

        // const match = data[i];
        // template.dataset.id = match.id;

        // if (supportsTemplate()) {
            let t1, t2, div1, div2, cln
            t1 = document.getElementById('grid-container');
            div1 = document.querySelector('.card');

            for (let i = 0; i < 8; i++) {
                const template = FYSCloud.Utils.parseHtml(userTemplate)[0];

                t1.appendChild(template)

                console.log(template)


                const match = data[i];
                matchTemplate.dataset.id = match.id;

                template.querySelector(".namen").innerHTML = match.name;
                template.querySelector(".locatie").innerHTML = match.location;
                template.querySelector(".leeftijd").innerHTML = match.date_of_birth;
                template.querySelector(".datumalles").innerHTML = new Date(match.beschikbaarVanaf).toLocaleDateString();

                template.addEventListener("click", function () {
                    const matchId = this.dataset.id;

                    FYSCloud.URL.redirect("travelers.html", {
                        id: matchId
                    });
                });

                document.querySelector(".matches").appendChild(matchTemplate);
            }


        // }

    }
})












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
