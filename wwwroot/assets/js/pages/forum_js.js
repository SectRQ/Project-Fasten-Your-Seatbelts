/**
 * de js van forum page
 * @author Hakan
 */

let RealNeededId = []
let idF = 0;
let id1 = 0;
let offsett = 0;
let allQuestions = [];
const ingelogdUserId = FYSCloud.Session.get("userId");

// FYSCloud.API.queryDatabase(
//     "SELECT FROM forum name WHERE id ",
//     [inputMail, ingelogdUserName, subject, question])

document.addEventListener("DOMContentLoaded", function () {
    insertQuestion();
    open();
    close();
    displayEmailLoggedinUser();

    pagination()
    clickAndSearchQuestion();
    // document.querySelector(".voegAanForum").addEventListener('click', insertQuestion);

    let ingelogdUserName = FYSCloud.Session.get("userName");
    console.log(ingelogdUserName);

    const ingelogdUserId = FYSCloud.Session.get("userId");
    console.log(ingelogdUserId);

})

function pagination() {
    let volgende = document.querySelector(".nextB")
    let vorige = document.querySelector(".vorigeB")
    getAllForums();

    volgende.addEventListener("click", function () {
        offsett = offsett + 3
        getAllForums()
        console.log(offsett)
    })

    // vorige.addEventListener("click", function () {
    //     alert("a")
    //     offsett = offsett - 2
    //     let idF = id1 + 2;
    //     console.log(idF)
    //     getAllForums(idF)
    //     console.log(offsett)
    // })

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
    FYSCloud.API.queryDatabase( // WHERE f.email = ? //d
        "SELECT f.subject, f.full_name, f.question, f.created_at, f.idforum, u.name,u.last_name, u.profile_picture,u.id FROM forum f INNER JOIN user u ON f.email = u.email ORDER BY created_at DESC LIMIT 3 OFFSET ?",[offsett] //d
        // [inputMail] //d
    ).then(function (userData) {
        for (let i = 0; i < userData.length; i++) {
            console.log(userData.length)
        }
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
                forum.querySelector(".amountReactions").addEventListener("click", function () {
                    // als de id jouw eigen account is ga naar de profiel ipv profiel match.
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





// /**
//  * de js van forum page
//  * @author Hakan
//  */
//
// let allQuestions = [];
// const ingelogdUserId = FYSCloud.Session.get("userId");
//
// // FYSCloud.API.queryDatabase(
// //     "SELECT FROM forum name WHERE id ",
// //     [inputMail, ingelogdUserName, subject, question])
//
// document.addEventListener("DOMContentLoaded", function () {
//     insertQuestion();
//     open();
//     close();
//     displayEmailLoggedinUser();
//
//     getAllForums();
//     clickAndSearchQuestion();
//     // document.querySelector(".voegAanForum").addEventListener('click', insertQuestion);
//
//     let ingelogdUserName = FYSCloud.Session.get("userName");
//     console.log(ingelogdUserName);
//
//     const ingelogdUserId = FYSCloud.Session.get("userId");
//     console.log(ingelogdUserId);
//
// })
//
// /**
//  * Opent de overlay als je op de plus klikt voor vraaag toevoegen
//  * @see overlay
//  */
// function open() {
//     let openOverlayButton = document.getElementById("voegVraag");
//     openOverlayButton.addEventListener("click", function () {
//         if (!FYSCloud.Session.get("userMail")) {
//             alert("U moet inloggen om een vraag te kunnen stellen");
//             return;
//         }
//         document.getElementById("overlayForum").style.display = "block";
//     })
// }
//
// function close() {
//     let leaveOverlay = document.getElementById("leaveOverlay")
//     leaveOverlay.addEventListener("click", function () {
//         document.getElementById("overlayForum").style.display = "none";
//     })
// }
//
// function displayEmailLoggedinUser() {
//     document.getElementById("mailForum").value = FYSCloud.Session.get("userMail");
// }
//
// function insertQuestion() {
//     const sendQuestion = document.querySelector(".voegAanForum")
//
//     sendQuestion.addEventListener("click", function () {
//         let ingelogdUserName = FYSCloud.Session.get("userName");
//         let inputMail = document.getElementById("mailForum").value;
//         let subject = document.getElementById("onderwerpForum").value;
//         let question = document.getElementById("vraagForum").value;
//
//         if (!(inputMail && subject && question)) {
//             return alert("Vul alle velden in!");
//         }
//
//         // Cheken of de vraag voorkomt in de database
//         const questionFound = allQuestions.find(obj => obj.question === question);
//         console.log(questionFound)
//
//         // als de vraag bestaat in database krijg je alert.
//         if (questionFound) {
//             return alert("Deze vraag bestaat al! Zoek hem op!");
//         }
//
//         // alert als alles gelukt is
//         alert("Succesvol geplaatst")
//         document.getElementById("overlayForum").style.display = "none";
//
//
//         console.log(inputMail)
//         console.log(subject)
//         console.log(question)
//         // SELECT u.email, u.profile_picture FROM user u INNER JOIN forum f WHERE f.email = "hakanbektas934@gmail.com" AND question = "kaas" AND subject = "Wat zijn jouw top 3 favoriete landen?";
//         FYSCloud.API.queryDatabase(
//             "INSERT INTO forum (email, full_name, subject, question) VALUES (?, ?, ?, ?)",
//             [inputMail, ingelogdUserName, subject, question]
//         ).then(function (data) {
//             console.log(data);
//         })
//             .catch(function (reason) {
//                 console.log(reason)
//             })
//     })
// }
//
// function getAllForums() {
//     FYSCloud.API.queryDatabase( // WHERE f.email = ? //d
//         "SELECT f.subject, f.full_name, f.question, f.created_at, u.name,u.last_name, u.profile_picture,u.id FROM forum f INNER JOIN user u ON f.email = u.email ORDER BY created_at DESC LIMIT 4", //d
//         // [inputMail] //d
//     ).then(function (userData) {
//         console.table(userData);
//         allQuestions = userData;
//         showQuestion(userData);
//
//     }).catch(function (reason) {
//         console.log(reason);
//     })
// }
//
// function showQuestion(allForums) {
//     // let inputMail =  FYSCloud.Session.get("userMail");//d
//
//     // Variable maken die de email van de gebruiker
//
//     // SELECT f.subject, f.full_name, u.name FROM forum f INNER JOIN user u ON f.email = u.email WHERE f.email = 'hakanbektas934@gmail.com'
//
//     //SELECT * FROM forum WHERE email = ? AND question = ?
//     // FYSCloud.API.queryDatabase( // WHERE f.email = ? //d
//     //     "SELECT f.subject, f.full_name, f.question, f.created_at, u.name, u.profile_picture FROM forum f INNER JOIN user u ON f.email = u.email", //d
//     //     // [inputMail] //d
//     // ).then(function (userData) {
//     //     console.table(userData);
//     //     allQuestions = userData;
//
//     for (let i = 0; i < allForums.length; i++) {
//         const selectedUserData = allForums[i];
//         //     if (data0[i].question.length == 1 ) {
//         //         alert("U heeft deze exacte vraag al gesteld");
//         //         return;
//         //     } else {
//         //         alert("Succesvol vraag geplaatst.")
//         //     }
//         //
//
//
//         let date = selectedUserData["created_at"].split('T');
//         FYSCloud.Utils.fetchAndParseHtml("assets/templates/forumAskedTemplate.html")
//             .then(function (forumCard) {
//                 const forum = forumCard[0];
//                 forum.querySelector(".subjectForum").innerHTML = selectedUserData["subject"];
//                 forum.querySelector(".questionForum").innerHTML = selectedUserData["question"];
//                 forum.querySelector(".dateForum").innerHTML = date[0];
//                 forum.querySelector(".authorForum").innerHTML = selectedUserData["name"];
//                 forum.querySelector(".authorLastName").innerHTML = selectedUserData["last_name"];
//                 forum.querySelector(".imageForum").src = selectedUserData["profile_picture"];
//
//
//                 forum.querySelector(".amountReactions").addEventListener("click", function () {
//                     if (selectedUserData.id == ingelogdUserId) {
//                         FYSCloud.URL.redirect("profile.html",
//                             {
//                                 id: selectedUserData.id
//                             })
//                     } else if (!ingelogdUserId){
//                         return alert("U moet inloggen om profielen in te zien.")
//                     }
//                     else {
//                         FYSCloud.URL.redirect("profiel_match.html",
//                             {
//                                 id: selectedUserData.id
//                             })
//                     }
//                 })
//                 document.querySelector(".subforum-row").appendChild(forum);
//
//             }).catch(function (err) {
//             console.log(err);
//         })
//     }
// }
//
//
// function clickAndSearchQuestion() {
//     let search = document.querySelector(".search");
//     search.addEventListener("click", function () {
//         let searchValue = document.querySelector(".searchBarForum").value;
//         console.log("Test")
//         FYSCloud.API.queryDatabase(
//             "SELECT question, subject FROM forum WHERE question like ? OR subject like ?", [`${searchValue}%`, [`${searchValue}%`]]
//         ).then(function (qAndS) {
//             console.log(qAndS)
//                 searchQuestion();
//         }).catch(function (err) {
//             console.log(err);
//         })
//     })
// }
//
// function searchQuestion() {
//     let searchValue = document.querySelector(".searchBarForum").value;
//
//     searchValue = searchValue.toLowerCase();
//
//
//     if (!searchValue) {
//         return  alert("U heeft niks ingevuld.")
//     }
//     let forumCard = document.getElementsByClassName("alles");
//
//     for (let i = 0; i < forumCard.length; i++) {
//         if (!forumCard[i].innerHTML.toLowerCase().includes(searchValue)) {
//             forumCard[i].style.display = "none";
//         } else {
//             forumCard[i].style.display = "grid";
//         }
//     }
//
// }




