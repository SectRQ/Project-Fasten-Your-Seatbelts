document.addEventListener("DOMContentLoaded", function () {


    FYSCloud.API.queryDatabase(
        "SELECT * FROM review"
    ).then(function (data) {
        data.forEach(element => {
            createcards(element);
        });
    }).catch(function (reason) {
        console.log(reason);
    });

    FYSCloud.API.queryDatabase(
        "INSERT INTO friend_request (reviewText) VALUES (?)",
        [textOfReview]
    ).then(function (data) {
        data.forEach(element => {
            createReview(element);
        });
    }).catch(function (reason) {
        console.log(reason);
    });

    const sessionId = FYSCloud.Session.get('userId');
    console.log(sessionId);

    function createReview(data) {
        let btnReview = document.querySelector('.btnReview');
        const textOfReview = document.querySelector(".textreview").value;
        btnReview.addEventListener("click", function () {
            textOfReview.user;
        })
    }

    function createcards(data) {
        FYSCloud.Utils.fetchAndParseHtml("assets/templates/reviewTemplate.html")
            .then(function (xhtmlx) {

                const stemplate = xhtmlx[0];

                /**
                 *  template informatie gecreerd
                 */
                stemplate.querySelector(".Name").innerHTML = data["name"];
                stemplate.querySelector(".email").innerHTML = data["email"];
                stemplate.querySelector("#imgReview").src = data["profilePicture"];
                stemplate.querySelector(".comment").innerHTML = data["reviewText"];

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

