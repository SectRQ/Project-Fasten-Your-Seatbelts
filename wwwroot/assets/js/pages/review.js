document.addEventListener("DOMContentLoaded", function () {

})

/*
const sessionId = FYSCloud.Session.get('userId');
console.log(sessionId);
function createReview() {
    let btnReview = document.querySelector('.btnReview');
    const textOfReview = document.querySelector(".textreview")
    btnReview.addEventListener("click", function () {
        FYSCloud.API.queryDatabase("INSERT INTO friend_request (reviewText,email) VALUES (?,?)",
            [textOfReview])
            .then(function (data) {
                id;
                console.log(data)
            }).catch(function (reason) {
            console.log(reason)
        })
    });
}*/


function openForm() {
    document.getElementById("myForm").style.display = "block";
}

function closeForm() {
    document.getElementById("myForm").style.display = "none";
}

