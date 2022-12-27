document.addEventListener("DOMContentLoaded", function () {

    const btnSubmit=document.querySelector('.btnSubmit');

    btnSubmit.addEventListener('click',function (){

        let reviewtext=document.querySelector('.textreview').value;
        let email=document.querySelector('.emailReview').value;
        let user = FYSCloud.Session.get("userName");
        let outputStars=document.querySelector('.starOutput').value;

        FYSCloud.API.queryDatabase(
            "INSERT INTO revieww (email, reviewtext, nameOfUser,stars) VALUES (?,?,?,?)",[email, reviewtext,user,outputStars]
        ).then(function (data) {
            data.forEach(element => {
                createcards(element);
            });
        }).catch(function (reason) {
            console.log(reason);
        });
    })



    FYSCloud.API.queryDatabase(
        "SELECT a.email,a.reviewtext,a.nameOfUser,a.created,a.stars,s.name,s.profile_picture FROM revieww a INNER JOIN user s ON a.email=s.email ",
    ).then(function (data) {
        data.forEach(element => {
            createcards(element);
        });
    }).catch(function (reason) {
        console.log(reason);
    });



    (function(){
        let sr = document.querySelectorAll('.my-star');
        let i = 0;
        //loop through stars
        while (i < sr.length){
            //attach click event
            sr[i].addEventListener('click', function(){
                //current star
                let cs = parseInt(this.getAttribute("data-star"));
                //output current clicked star value
                document.querySelector('#output').value = cs;
                /our first loop to set the class on preceding star elements/
                let pre = cs; //set the current star value
                //loop through and set the active class on preceding stars
                while(1 <= pre){
                    //check if the classlist contains the active class, if not, add the class
                    if(!document.querySelector('.star-'+pre).classList.contains('is-active')){
                        document.querySelector('.star-'+pre).classList.add('is-active');
                    }
                    //decrement our current index
                    --pre;
                }//end of first loop

                /our second loop to unset the class on succeeding star elements/
                //loop through and unset the active class, skipping the current star
                let succ = cs+1;
                while(5 >= succ){
                    //check if the classlist contains the active class, if yes, remove the class
                    if(document.querySelector('.star-'+succ).classList.contains('is-active')){
                        document.querySelector('.star-'+succ).classList.remove('is-active');
                    }
                    //increment current index
                    ++succ;
                }

            })//end of click event
            i++;
        }//end of while loop
    })();//end of function


    // starsWrapper


    /* FYSCloud.API.queryDatabase(
         "SELECT * FROM revieww"
     ).then(function (data) {
         data.forEach(element => {
             createcards(element);
         });
     }).catch(function (reason) {
         console.log(reason);
     });*/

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
                stemplate.querySelector(".timeDate").innerHTML = data["created"];

                for (let i = 0; i < data["stars"]; i++) {
                    const starObj = document.createElement("i");

                    const starNumber = i + 1;

                    starObj.className = `my-star star-${starNumber}`;
                    starObj.dataset.star = starNumber.toString();

                    stemplate.querySelector(".star-wrapper").appendChild(starObj);
                }

                document.querySelector(".testimonial-box-container").appendChild(stemplate);

                let userid = FYSCloud.Session.get("userId");


            })

    }




})


function openForm() {
    document.getElementById("myForm").style.display = "block";
}

function closeForm() {
    document.getElementById("myForm").style.display = "none";
}
