/**
 * de js van forum page
 * @author Hakan
 */
document.addEventListener("DOMContentLoaded", function () {
    insertQuestion();
    open();
    close();
    displayEmailLoggedinUser();


    let ingelogdUserName = FYSCloud.Session.get("userName");
    console.log(ingelogdUserName);

    const ingelogdUserId = FYSCloud.Session.get("userId");
    console.log(ingelogdUserId);

})

function open() {
    let openOverlayButton = document.getElementById("voegVraag");
    openOverlayButton.addEventListener("click", function () {
        document.getElementById("overlayForum").style.display = "block";
    })
}

function close() {
    let leaveOverlay = document.getElementById("leaveOverlay")
    leaveOverlay.addEventListener("click", function () {
        document.getElementById("overlayForum").style.display = "none";
    })

}

function displayEmailLoggedinUser() {
    document.getElementById("mailForum").value = FYSCloud.Session.get("userMail");
}

function insertQuestion() {
    const sendQuestion = document.querySelector(".voegAanForum");

    sendQuestion.addEventListener("click", function () {
        let inputMail = document.getElementById("mailForum").value;
        let ingelogdUserName = FYSCloud.Session.get("userName");
        let subject = document.getElementById("onderwerpForum").value;
        let question = document.getElementById("vraagForum").value;

        if (!inputMail || !subject || !question) {
            alert("Vul alle velden in!");
            return;
        }
        console.log(inputMail)
        console.log(subject)
        console.log(question)
        // SELECT u.email, u.profile_picture  FROM user u INNER JOIN forum f WHERE f.email = "hakanbektas934@gmail.com" AND question = "kaas" AND subject = "Wat zijn jouw top 3 favoriete landen?";
        FYSCloud.API.queryDatabase(
            "INSERT INTO forum (email, full_name, subject, question) VALUES (?, ?, ?, ?)",
            [inputMail, ingelogdUserName, subject, question]
        ).then(function (data) {
            console.log(data);

            FYSCloud.API.queryDatabase(
                "SELECT * FROM forum WHERE email = ? AND question = ?",
                [inputMail, question]
            ).then(function (data0) {
                for (let i = 0; i < data0.length; i++) {
                    const userForum = data0[i];
                    console.log(data0[i].question.length)
                    if (data0[i].question.length == 1 ) {
                        alert("U heeft deze exacte vraag al gesteld");
                        return;
                    } else {
                        alert("Succesvol vraag geplaatst.")
                    }

                    FYSCloud.Utils.fetchAndParseHtml("assets/templates/forumAskedTemplate.html")
                        .then(function (data1) {
                            const forum = data1[0];
                            forum.querySelector(".subjectForum").innerHTML = userForum["subject"];
                            forum.querySelector(".questionForum").innerHTML = userForum["question"];
                            forum.querySelector(".dateForum").innerHTML = userForum["created_at"];
                            forum.querySelector(".authorForum").innerHTML = userForum["full_name"];
                            document.querySelector(".subforum-row").appendChild(forum);
                        }).catch(function (err) {
                        console.log(err);
                    })
                }
            })
        })
            .catch(function (reason) {
                console.log(reason);
            })
    })

}


//
// function on() {
//     let voegVraag = document.getElementById("voegVraag");
//     voegVraag.addEventListener('click', function () {
//         document.getElementById("overlayForum").style.display = "block";
//     })
// }
//
// /**
//  * Je ziet de overlay weggaan als je erop klikt
//  * @see overlay weggaan
//  */
// function off() {
//     let xButton = document.getElementById('leaveButton');
//     xButton.addEventListener('click', function () {
//         (document.getElementById("overlayForum").style.display = "none");
//     })
