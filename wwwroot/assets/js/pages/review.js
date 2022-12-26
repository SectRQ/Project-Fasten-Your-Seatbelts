document.addEventListener("DOMContentLoaded", function () {

    const btnSubmit=document.querySelector('.btnSubmit');

    btnSubmit.addEventListener('click',function (){

  let reviewtext=document.querySelector('.textreview').value;
  let email=document.querySelector('.emailReview').value;
        let user = FYSCloud.Session.get("userName");
        let userid = FYSCloud.Session.get("userId");


        FYSCloud.API.queryDatabase(
        "INSERT INTO revieww (email, reviewtext, nameOfUser) VALUES (?,?,?)",[email, reviewtext,user]
    ).then(function (data) {
        data.forEach(element => {
            createcards(element);
        });
    }).catch(function (reason) {
        console.log(reason);
    });
    })



    FYSCloud.API.queryDatabase(
        "SELECT a.email,a.reviewtext,a.nameOfUser,s.name,s.profile_picture FROM revieww a INNER JOIN user s ON a.email=s.email",
    ).then(function (data) {
        data.forEach(element => {
            createcards(element);
        });
    }).catch(function (reason) {
        console.log(reason);
    });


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
                stemplate.querySelector(".email").innerHTML = data["email"];
                stemplate.querySelector("#imgReview").src = data["profile_picture"];
                stemplate.querySelector(".comment").innerHTML = data["reviewtext"];

                document.querySelector(".testimonial-box-container").appendChild(stemplate);

            })

    }




})


function openForm() {
    document.getElementById("myForm").style.display = "block";
}

function closeForm() {
    document.getElementById("myForm").style.display = "none";
}

