const ingelogdUserId = FYSCloud.Session.get("userId");
const matchId = FYSCloud.URL.queryString("idforum");

document.addEventListener("DOMContentLoaded", function () {
    emailValue();
    open();
    close();
    matchQuestion(matchId);
    getAllAnswers();
    clickAndSearchQuestion()

})

function matchQuestion(matchId) {
    FYSCloud.API.queryDatabase("SELECT f.subject, f.full_name, f.question, f.created_at, u.name,u.last_name, u.profile_picture,u.id FROM forum f INNER JOIN user u ON f.email = u.email WHERE idforum=?", [matchId])
        .then(function (data) {
            const selectedUserData = data[0];
            let date = selectedUserData["created_at"].split('T');
            FYSCloud.Utils.fetchAndParseHtml("assets/templates/forumAnswerTemplate.html")
                .then(function (forumCard) {
                    insertAnswer(selectedUserData["question"])
                    const forum = forumCard[0];
                    forum.querySelector(".subjectForum").innerHTML = selectedUserData["subject"];
                    forum.querySelector(".questionForum").innerHTML = selectedUserData["question"];
                    forum.querySelector(".dateForum").innerHTML = date[0];
                    forum.querySelector(".authorForum").innerHTML = selectedUserData["name"];
                    forum.querySelector(".authorLastName").innerHTML = selectedUserData["last_name"];
                    forum.querySelector(".imageForum").src = selectedUserData["profile_picture"];

                    forum.querySelector(".amountReactions").addEventListener("click", function () {
                        if (selectedUserData.id == ingelogdUserId) {
                            FYSCloud.URL.redirect("profile.html",
                                {
                                    id: selectedUserData.id
                                })
                        } else if (!ingelogdUserId) {
                            return alert("U moet inloggen om profielen in te zien.")
                        } else {
                            FYSCloud.URL.redirect("profiel_match.html",
                                {
                                    id: selectedUserData.id
                                })
                        }
                    })

                    document.querySelector(".subforum-row").appendChild(forum);

                }).catch(function (err) {
                console.log(err);
            })
            console.log(data)
        }).catch(function (reason) {
        console.log(reason)
    })
}

function open() {
    let openOverlayButton = document.getElementById("voegVraag");
    openOverlayButton.addEventListener("click", function () {
        if (!FYSCloud.Session.get("userMail")) {
            alert("U moet inloggen om een vraag te kunnen stellen");
            return;
        }
        document.getElementById("overlayForum").style.display = "block";
    })
}

function close() {
    let leaveOverlay = document.getElementById("leaveOverlay")
    leaveOverlay.addEventListener("click", function () {
        document.getElementById("overlayForum").style.display = "none";
    })
}

function emailValue() {
    let emailInput = document.querySelector("#mailForum");
    emailInput.value = FYSCloud.Session.get("userMail");
}

function insertAnswer(question) {

    let addAnswerButton = document.querySelector(".voegAanForum");
    addAnswerButton.addEventListener("click", function () {
        let emailInput = document.querySelector("#mailForum").value;
        let antwoord = document.querySelector("#vraagForum").value;

        alert("Succuesvol uw antwoord geplaatst.")
        document.getElementById("overlayForum").style.display = "none";



        FYSCloud.API.queryDatabase(
            "INSERT INTO forum_answer (email,answer,answeredQuestion, answeredQuestionId) VALUES (?, ?, ?, ?)",
            [emailInput, antwoord, question, matchId]
        ).then(function (data){
            console.log(data);

            location.reload()

        }).catch(function (err){
            console.log(err);
        })
    })
}

function getAllAnswers() {
    FYSCloud.API.queryDatabase( // WHERE f.email = ? //d
        "SELECT  f.answer, f.created_at, f.idForum_answer, f.answeredQuestionId, u.name,u.last_name, u.profile_picture,u.id, v.subject FROM forum_answer f INNER JOIN user u ON f.email = u.email INNER JOIN forum v ON v.idforum = f.answeredQuestionId WHERE f.answeredQuestionId = ? ORDER BY created_at DESC", [matchId]
    ).then(function (data){
        console.log(data)
        let neededID = data[0];
        neededID = neededID["answeredQuestionId"]
        if (neededID === matchId) {
            console.log(neededID)
            showAnswers(data);
        } else {

        }
    }).catch(function (err){
        console.log(err)
    })
}

function showAnswers(answers) {

    for (let i = 0; i < answers.length; i++) {
        const selectedAnswer = answers[i];

            // console.log(selectedAnswer["v.question"][matchId])
            let date = selectedAnswer["created_at"].split('T');

            FYSCloud.Utils.fetchAndParseHtml("assets/templates/forumAnswerTemplate.html")
                .then(function (answerCard) {
                    const answer = answerCard[0];

                    answer.querySelector(".subjectForum").innerHTML = selectedAnswer["subject"];
                    answer.querySelector(".questionForum").innerHTML = selectedAnswer["answer"];
                    answer.querySelector(".dateForum").innerHTML = date[0];
                    answer.querySelector(".authorForum").innerHTML = selectedAnswer["name"];
                    answer.querySelector(".authorLastName").innerHTML = selectedAnswer["last_name"];
                    answer.querySelector(".imageForum").src = selectedAnswer["profile_picture"];

                    answer.querySelector(".seeProfile").addEventListener("click", function (){
                        if (selectedAnswer.id == ingelogdUserId) {
                            FYSCloud.URL.redirect("profile.html",
                                {
                                    id: selectedAnswer.id
                                })
                        } else if (!ingelogdUserId) {
                            return alert("U moet inloggen om profielen in te zien.")
                        } else {
                            FYSCloud.URL.redirect("profiel_match.html",
                                {
                                    id: selectedAnswer.id
                                })
                        }
                    })
                        document.querySelector(".antwoorden").appendChild(answer);

                }).catch(function (err) {
                console.log(err)
            })
        }
}

function clickAndSearchQuestion() {
    let search = document.querySelector(".search");

    search.addEventListener("click", function () {
        console.log("Test search")
        alert("a")
            searchPerson();
    })
}

function searchPerson() {
    let searchValue = document.querySelector(".searchBarForum").value;

    searchValue = searchValue.toLowerCase();
    console.log()

    if (!searchValue) {
        return  alert("U heeft niks ingevuld.")
    }
    let forumCard = document.getElementsByClassName("alles");

    for (let i = 0; i < forumCard.length; i++) {
        if (!forumCard[i].innerHTML.toLowerCase().includes(searchValue)) {
            forumCard[i].style.display = "none";
        } else {
            forumCard[i].style.display = "grid";
        }
    }

}


