document.addEventListener("DOMContentLoaded", function () {
    modal();
    const btnSubmit = document.querySelector('.btnSubmit');

    let userId = FYSCloud.Session.get("userId");
    let btnReview = document.getElementById('myBtn');
    if (!userId) {
        btnReview.style.display = "none"
    }

    btnSubmit.addEventListener('click', function () {
        let reviewtext = document.querySelector('.textreview').value;
        let email = document.querySelector('.emailReview').value;
        let user = FYSCloud.Session.get("userName");
        let outputStars = document.querySelector('.starOutput').value;


        if (!(reviewtext && email && outputStars)) {
            alert("U heeft niet alle velden ingevuld")
        } else {
            /* btnSubmit.addEventListener("click",location.reload(){

             })*/
            alert("Uw review is succesvol geplaatst")
        }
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
    /*        "SELECT a.email,a.reviewtext,a.nameOfUser,a.created,a.stars,s.name,s.profile_picture FROM revieww a INNER JOIN user s ON a.email=s.email",
    */
    FYSCloud.API.queryDatabase(
        "SELECT a.email,a.reviewtext,a.nameOfUser,a.stars,s.name,s.profile_picture FROM revieww a INNER JOIN user s ON a.email=s.email",
    ).then(function (data) {
        data.forEach(element => {
            createcards(element);
        });
    }).catch(function (reason) {
        console.log(reason);
    });
    /* FYSCloud.API.queryDatabase(
         "SELECT a.email,a.reviewtext,a.nameOfUser,a.created,a.stars,s.name,s.profile_picture FROM revieww a INNER JOIN user s ON id = id ")
         .then(function (data) {
         data.forEach(element => {
             createcards(element);
         });
     }).catch(function (reason) {
         console.log(reason);
     });*/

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

    function createcards(data) {
        FYSCloud.Utils.fetchAndParseHtml("assets/templates/reviewTemplate.html")
            .then(function (xhtmlx) {

                const stemplate = xhtmlx[0];

                /**
                 *  template informatie gecreerd
                 */
                stemplate.querySelector(".Name").innerHTML = data["nameOfUser"];
                /*
                                stemplate.querySelector(".email").innerHTML = data["email"];
                */
                stemplate.querySelector("#imgReview").src = data["profile_picture"];
                stemplate.querySelector(".comment").innerHTML = data["reviewtext"];


                /** mischien laat ik dit*/
              /*  let userIdd = FYSCloud.Session.get("userId");
                if(!(userIdd)){*/
               /*     const img = document.querySelector("#imgReview");
                    img.src = "assets/img/travelers14.png";*/
                   /* let profilePicture= stemplate.querySelector("#imgReview");
                    profilePicture.style.display="none";

                }*/
                /*
                                stemplate.querySelector(".timeDate").innerHTML = data["created"];
                */

                /*
                                const date = new Date(data["created"]);
                                const today = new Date();
                                const yearOld = today.getDate() - date.getDate();
                                stemplate.querySelector('.timeDate').innerHTML = `${yearOld} jaar oud`;

                */
                for (let i = 0; i < data["stars"]; i++) {
                    const starObj = document.createElement("i");

                    const starNumber = i + 1;

                    starObj.className = `my-star star-${starNumber}`;
                    starObj.dataset.star = starNumber.toString();

                    stemplate.querySelector(".star-wrapper").appendChild(starObj);
                }

                document.querySelector(".testimonial-box-container").appendChild(stemplate);

            })
    }

})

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


/*

function openForm() {
    document.getElementById("myForm").style.display = "block";
}

function closeForm() {
    document.getElementById("myForm").style.display = "none";
}
*/

