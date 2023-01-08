/**Dom gecreerd*/
document.addEventListener("DOMContentLoaded", function () {
    /* let email = document.querySelector('.emailReview');
     email.value = FYSCloud.Session.get("userMail");*/
    /**Buiten dom een functie gemaakt en in dom aangeroepen*/
    modal();


    /**BUTTON via javascript gecreerd*/
    let myDiv = document.getElementById("myBtn");
    let button = document.createElement('BUTTON');
    button.id = 'buttonClick';
    let text = document.createTextNode('Klik hierop om een review te plaatsen');
    button.appendChild(text);
    myDiv.appendChild(button);


    /** submit button als je niet bent ingelogd zien zie je dat niet*/
    const btnSubmit = document.querySelector('.btnSubmit');
    let email = document.querySelector('.emailReview');
    email.value = FYSCloud.Session.get("userMail");
    let userId = FYSCloud.Session.get("userId");
    let btnReview = document.getElementById('myBtn');
    if (!userId) {
        btnReview.style.display = "none"
    }

    /**zorgen dat als je op btnSumbit knop drukt dat de ingevulde waardes in sql komt */
    btnSubmit.addEventListener('click', function () {

        let reviewtext = document.querySelector('.textreview').value;
        let user = FYSCloud.Session.get("userName");
        let outputStars = document.querySelector('.starOutput').value;
        let email = document.querySelector('.emailReview').value;
        email.value = FYSCloud.Session.get("userMail");
        /** Als je niks invult bij review invullen krijg je alert*/
        if (!(reviewtext && email && outputStars)) {
            alert("U heeft niet alle velden ingevuld")
        } else {
            alert("Uw review is succesvol geplaatst")
        }

        /**gevraagde data inserten*/
        FYSCloud.API.queryDatabase(
            "INSERT INTO revieww (email, reviewtext, nameOfUser,stars) VALUES (?,?,?,?)", [email, reviewtext, user, outputStars]
        ).then(function (data) {
            data.forEach(element => {
                createcards(element);
            });
        }).catch(function (reason) {
            console.log(reason);
        });
    })


    /**Inner join gebruikt om data van de ingevoerde mail te krijgen*/
    FYSCloud.API.queryDatabase(
        "SELECT a.email,a.reviewtext,a.nameOfUser,a.stars,created,s.name,s.profile_picture FROM revieww a INNER JOIN user s ON a.email=s.email ORDER BY created DESC LIMIT 12",
    ).then(function (data) {
        data.forEach(element => {
            createcards(element);
        });
    }).catch(function (reason) {
        console.log(reason);
    });


    /**Bij modal sterren laten zien en werkend krijgen*/
    (function () {
        let sr = document.querySelectorAll('.my-star');
        let i = 0;
        //loop through stars
        while (i < sr.length) {
            //attach click event
            sr[i].addEventListener('click', function () {
                //current star
                let cs = parseInt(this.getAttribute("data-star"));
                //output current clicked star value
                document.querySelector('#output').value = cs;
                /our first loop to set the class on preceding star elements/
                let pre = cs; //set the current star value
                //loop through and set the active class on preceding stars
                while (1 <= pre) {
                    //check if the classlist contains the active class, if not, add the class
                    if (!document.querySelector('.star-' + pre).classList.contains('is-active')) {
                        document.querySelector('.star-' + pre).classList.add('is-active');
                    }
                    //decrement our current index
                    --pre;
                }//end of first loop

                /our second loop to unset the class on succeeding star elements/
                //loop through and unset the active class, skipping the current star
                let succ = cs + 1;
                while (5 >= succ) {
                    //check if the classlist contains the active class, if yes, remove the class
                    if (document.querySelector('.star-' + succ).classList.contains('is-active')) {
                        document.querySelector('.star-' + succ).classList.remove('is-active');
                    }
                    //increment current index
                    ++succ;
                }

            })//end of click event
            i++;
        }//end of while loop
    })();//end of function

    /**kaart gecreerd dat data uit database haalt*/
    function createcards(data) {
        FYSCloud.Utils.fetchAndParseHtml("assets/templates/reviewTemplate.html")
            .then(function (xhtmlx) {

                const stemplate = xhtmlx[0];

                /**
                 *  template informatie gecreerd
                 */
                stemplate.querySelector(".Name").innerHTML = data["nameOfUser"];

                stemplate.querySelector("#imgReview").src = data["profile_picture"];
                stemplate.querySelector(".comment").innerHTML = data["reviewtext"];

                /**
                 * For loop gecreerd om de star rating te laten zien
                 * */
                for (let i = 0; i < data["stars"]; i++) {
                    const starObj = document.createElement("i");

                    const starNumber = i + 1;

                    starObj.className = `my-star star-${starNumber}`;
                    starObj.dataset.star = starNumber.toString();

                    stemplate.querySelector(".star-wrapper").appendChild(starObj);
                }

                document.querySelector(".reviewBoxContainer").appendChild(stemplate);

            }).catch((err) => {
            console.error(err);
        })
    }
})

/**Modal gecreerd zodat je een overlay kan krijgen*/
function modal() {
    let modal = document.getElementById("myModal");

// Get the button that opens the modal
    let btn = document.getElementById("myBtn");

// Get the <span> element that closes the modal
    let span = document.getElementsByClassName("close")[0];

// When the user clicks the button, open the modal
    btn.onclick = function () {
        modal.style.display = "block";
    }

// When the user clicks on <span> (x), close the modal
    span.onclick = function () {
        modal.style.display = "none";
    }

    window.onclick = function (event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }
}
