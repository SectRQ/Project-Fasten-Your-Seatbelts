/**
 * de js van forumInteraction page
 * @author Hakan
 */

const ingelogdUserId = FYSCloud.Session.get("userId");
const matchId = FYSCloud.URL.queryString("idforum");
console.log(matchId)

document.addEventListener("DOMContentLoaded", function () {
    emailValue();
    open();
    close();
    matchQuestion(matchId);
    getAllAnswers();
    clickAndSearchQuestion();
    selectAmountAnswers();
})

/**
 * De gevoegde vraag weergeven.
 * @param matchId
 */
function matchQuestion(matchId) {
    // innerjoin pakt alles wat ik nodig heb en inner joinnt op de email van het forum gelijk is aan de email van de
    // user. Hij doet dit waar de idforum gelijk is aan de id van de url redirect waardoor je alleen de vraag ziet van
    // de geklikte vraag en geen ander.
    FYSCloud.API.queryDatabase(
        `SELECT f.subject, f.full_name, f.question, f.created_at, u.name,u.last_name,
         u.profile_picture,u.id FROM forum f INNER JOIN user u ON f.email = u.email WHERE f.idforum=?`, [matchId])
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
                            // als niet ingelogd dan alert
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

/**
 * open de overlay als er wordt gelikt op voeg vraag
 * @see overlay opened
 */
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

/**
 * zie de overlay sluiten als er wordt gelikt op de kruisje.
 * @see overlay closed.
 */
function close() {
    let leaveOverlay = document.getElementById("leaveOverlay")
    leaveOverlay.addEventListener("click", function () {
        document.getElementById("overlayForum").style.display = "none";
    })
}

/**
 * vul de email van de ingelogde gebruiker in de placeholder.
 */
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

        // question is de geselecteerd vraag van de template en komt van de database
        FYSCloud.API.queryDatabase(
            "INSERT INTO forum_answer (email,answer,answeredQuestion, answeredQuestionId) VALUES (?, ?, ?, ?)",
            [emailInput, antwoord, question, matchId]
        ).then(function (data){
            console.log(data);
            // refresh de page waardoor meteen de vraag te zien komt.
            location.reload()
        }).catch(function (err){
            console.log(err);
        })
    })
}

/**
 * laat alle antwoorden zien per vraag.
 * @see answers
 */
function getAllAnswers() {
    // dubbel innerjoin.ik innerjoin eerst op waar forum_answer mail is gelijk aan user_mail want dat is iets wat
    // beide tabellen hebben. Ik heb ook gegevens van beide tabelle nodig. Dan innerjoin ik forumid met match id.
    // Ik pak daarmee dan de subject van forum waar de geantwoorde vraag op reageerd. Ik zeg dan where geantwoord id
    // is gelijk aan match id dus laat alleen die data zien waar de geantwoord id is gelijk aan de id van de pagina
    // en van  de beantwoorde vraag dus.
    FYSCloud.API.queryDatabase(
        `SELECT  f.answer, f.created_at, u.name,u.last_name, u.profile_picture, u.id, v.subject FROM forum_answer f INNER JOIN 
         user u ON f.email = u.email INNER JOIN forum v ON v.idforum = f.answeredQuestionId 
         WHERE f.answeredQuestionId = ? ORDER BY created_at DESC`, [matchId]
    ).then(function (data){
        console.log(data)
        // in parameter zetten de data die ik selecteer
        showAnswers(data)
    }).catch(function (err){
        console.log(err)
    })
}

function showAnswers(answers) {

    for (let i = 0; i < answers.length; i++) {
        const selectedAnswer = answers[i];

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
                        // als de id van de select overeenkomt met de get id ga naar je eigen profiel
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
                    // class pakken waar ik de templates in wil uiten.
                        document.querySelector(".antwoorden").appendChild(answer);
                }).catch(function (err) {
                console.log(err)
            })
        }
}

/**
 * als je klikt op zoek dan voer je de zoek functie uit.
 * @see search result.
 */
function clickAndSearchQuestion() {
    let search = document.querySelector(".search");

    search.addEventListener("click", function () {
        console.log("Test search")
            searchPerson();
    })
}

/**
 * hij zoekt de persoon vanuit de templates.
 * search from templates.
 */
function searchPerson() {
    let searchValue = document.querySelector(".searchBarForum").value;

    searchValue = searchValue.toLowerCase();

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

/**
 * Telt de aantal antwoorden op een vraag
 */
function selectAmountAnswers() {
    FYSCloud.API.queryDatabase(
        // tel alle id die gelijk zijn aan answeredquestionId. Je telt zo alleen de antwoorden van de beatnwoordde vraag
        `SELECT COUNT(answeredQuestionId) FROM Forum_answer WHERE answeredQuestionId = ?`, [matchId]
    ). then(function (amountAnswer) {
        console.log(amountAnswer)
        showAmountAnswers(amountAnswer);
    }).catch(function (err) {
        console.log(err);
    })
}

/**
 *
 * @param amount antwoorden zien in de pagina
 */
function showAmountAnswers(amount) {

    for (let i = 0; i < amount.length; i++) {
        const amountAnswerData = amount[i];
        console.log(amountAnswerData)
        FYSCloud.Utils.fetchAndParseHtml("assets/templates/countAnswersTemplate.html")
            .then(function (amountAnswer) {
                const answer = amountAnswer[0];
                answer.querySelector(".amountAnswers").innerHTML = amountAnswerData["COUNT(answeredQuestionId)"];
                document.querySelector(".headerText1").appendChild(answer);
            }).catch(function (err) {
            console.log(err);
        })
    }
}



