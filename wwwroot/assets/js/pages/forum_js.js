/**
 * de js van forum page
 * @author Hakan
 */

//122
let offsett = 0;
let allQuestions = [];
const ingelogdUserId = FYSCloud.Session.get("userId");
console.log(ingelogdUserId)

document.addEventListener("DOMContentLoaded", function () {
    insertQuestion();
    open();
    close();
    displayEmailLoggedinUser();
    pagination()
    clickAndSearchQuestion();
})

function pagination() {
    getAllForums();
    let volgende = document.querySelector(".nextB")
    volgende.addEventListener("click", function () {
        offsett = offsett + 2
        getAllForums()
        console.log(offsett)
    })
}

/**
 * Klik op voeg vraag en open de overlay
 * @see overlay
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
 * als je op de kruis klikt wordt de overlay gesloten
 * @see overlay get closed
 */
function close() {
    let leaveOverlay = document.getElementById("leaveOverlay")
    leaveOverlay.addEventListener("click", function () {
        document.getElementById("overlayForum").style.display = "none";
    })
}

/**
 * zet email in de veld van email
 * @see email van ingelogd persoon
 */
function displayEmailLoggedinUser() {
    document.getElementById("mailForum").value = FYSCloud.Session.get("userMail");
}

/**
 * zet de gegevens van de gevoegde vraag in de database.
 * @see inserted gegevens.
 */
function insertQuestion() {
    const sendQuestion = document.querySelector(".voegAanForum")

    sendQuestion.addEventListener("click", function () {
        let ingelogdUserName = FYSCloud.Session.get("userName");
        let inputMail = document.getElementById("mailForum").value;
        let subject = document.getElementById("onderwerpForum").value;
        let question = document.getElementById("vraagForum").value;

        if (!(inputMail && subject && question)) {
            return alert("Vul alle velden in!");
        }

        // Cheken of de vraag voorkomt in de database
        const questionFound = allQuestions.find(obj => obj.question === question);
        console.log(questionFound)

        // als de vraag bestaat in database krijg je alert.
        if (questionFound) {
            return alert("Deze vraag bestaat al! Zoek hem op!");
        }

        // alert als alles gelukt is
        alert("Succesvol uw vraag geplaatst")
        document.getElementById("overlayForum").style.display = "none";

        console.log(inputMail)
        console.log(subject)
        console.log(question)
        FYSCloud.API.queryDatabase(
            "INSERT INTO forum (email, full_name, subject, question) VALUES (?, ?, ?, ?)",
            [inputMail, ingelogdUserName, subject, question]
        ).then(function (data) {
            location.reload()
            console.log(data);
        }).catch(function (reason) {
            console.log(reason)
        })
    })
}

/**
 * pak alle gegevens nodig voor de templates in te vullen.
 * @see benodigde data
 */
function getAllForums() {
    FYSCloud.API.queryDatabase(
        `SELECT f.subject, f.question, f.created_at, f.idforum, u.id, u.name,u.last_name, u.profile_picture FROM forum f INNER JOIN
         user u ON f.email = u.email ORDER BY created_at DESC LIMIT 2 OFFSET ?`,[offsett]
        // [inputMail] //d
    ).then(function (userData) {
        console.table(userData);
        allQuestions = userData;
        showQuestion(userData);
    }).catch(function (reason) {
        console.log(reason);
    })
}

/**
 * De vragen worden getoond op de pagina.
 * @param allForums
 */
function showQuestion(allForums) {
    // loop zolang als de aantal selected (data)
    for (let i = 0; i < allForums.length; i++) {
        // pak een specefieke data.
        const selectedUserData = allForums[i];

        let date = selectedUserData["created_at"].split('T');
        FYSCloud.Utils.fetchAndParseHtml("assets/templates/forumAskedTemplate.html")
            .then(function (forumCard) {
                const forum = forumCard[0];
                // vul elk template in met gegevens vanuit de database
                forum.querySelector(".subjectForum").innerHTML = selectedUserData["subject"];
                forum.querySelector(".questionForum").innerHTML = selectedUserData["question"];
                forum.querySelector(".dateForum").innerHTML = date[0];
                forum.querySelector(".authorForum").innerHTML = selectedUserData["name"];
                forum.querySelector(".authorLastName").innerHTML = selectedUserData["last_name"];
                forum.querySelector(".imageForum").src = selectedUserData["profile_picture"];

                // als je op reageer klikt dan wordt je geleid naar de interaction vraag en wordt de id van de vraag
                /// doorgeleid door de redirect naar de ander pagina
                forum.querySelector(".seeQuestion").addEventListener("click", function (){
                    FYSCloud.URL.redirect("forumInteraction.html",
                        {
                            idforum: selectedUserData.idforum,
                        })
                })

                // als profiel inzien klikt dan leiden naar profiel pagina met de id van de persoon
                // forum.querySelector(".amountReactions").addEventListener("click", function () {
                //     // als de id jouw eigen account is ga naar de profiel ipv profiel match.
                //     if (selectedUserData.id == ingelogdUserId) {
                //         FYSCloud.URL.redirect("profile.html",
                //             {
                //                 id: selectedUserData.id
                //             })
                //     } else if (!ingelogdUserId){
                //         return alert("U moet inloggen om profielen in te zien.")
                //     }
                //     else {
                //         FYSCloud.URL.redirect("profiel_match.html",
                //             {
                //                 id: selectedUserData.id
                //             })
                //     }
                // })
                forum.querySelector(".amountReactions").addEventListener("click", function () {
                    if (selectedUserData.id == ingelogdUserId) {
                        FYSCloud.URL.redirect("profile.html",
                            {
                                id: selectedUserData.id
                            })
                    } else if (!ingelogdUserId){
                        return alert("U moet inloggen om profielen in te zien.")
                    }
                    else {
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
    }
}

/**
 * Wanneer je op de button klikt wordt de search funtie aangeroepe
 * @see search.
 */
function clickAndSearchQuestion() {
    let search = document.querySelector(".search");
    search.addEventListener("click", function () {
        console.log("Test")
        searchQuestion();
    })
}

/**
 * Er wordt gechekt of bij de templates de vraag voorkomt
 */
function searchQuestion() {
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