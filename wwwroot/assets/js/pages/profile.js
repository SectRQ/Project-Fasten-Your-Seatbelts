document.addEventListener("DOMContentLoaded", function () {
    allModals();
    checkIngelogd();
    verified();

    /** Globale variabelen **/
    const userId = FYSCloud.Session.get("userId");
    const name = document.querySelector("#name-1");
    const provincie = document.querySelector("#staat");
    const email = document.querySelector("#profiel-mail");
    const imageInput = document.querySelector("#profilePicture");
    let uploadedImage = document.querySelector("#profilePreview");
    let selectThree = document.querySelector(".select3");
    let selectTwo = document.querySelector(".select2");
    let selectOne = document.querySelector(".select1");
    let nameChange = document.querySelector("#naam");
    let lastNameChange = document.querySelector("#achternaam");
    let ageChange = document.querySelector("#leeftijd");
    let emailChange = document.querySelector("#mail");
    let provincieInput = document.querySelector(".input-provincie");
    console.log(userId);

    /** Gegevens worden hier aangepast en in database gezet **/
    document.querySelector("#button-change").addEventListener("click", function () {
        FYSCloud.API.queryDatabase("SELECT birth FROM user WHERE id=?", [userId])
            .then(function (data) {
                const user = data[0];
                const date = new Date(user["birth"]);
                const today = new Date();
                const yearOld = today.getFullYear() - date.getFullYear();
                name.innerHTML = nameChange.value + " " + lastNameChange.value + ", " + `${yearOld}`;
                provincie.innerHTML = provincieInput.value;
                email.innerHTML = emailChange.value;
            });

        FYSCloud.API.queryDatabase("UPDATE user SET name =?, last_name =?, birth =?, email =?, state =? WHERE id =?",
            [nameChange.value, lastNameChange.value, ageChange.value, emailChange.value, provincieInput.value, userId])
            .then(function (data) {
                alert('Aanpassingen bevestigd!')
                console.log(data)
            }).catch(function (reason) {
            console.log(reason)
        });
    });

    /** Gegevens van de user worden van te voren in de input gezet. **/
    FYSCloud.API.queryDatabase("SELECT name, last_name, email, state FROM user WHERE id=?", [userId])
        .then(function (data) {
            console.log(data);
            const user = data[0]
            nameChange.value = user["name"];
            lastNameChange.value = user["last_name"];
            for (let i = 0; i < provincieInput.options.length; i++) {
                if (user["state"] === provincieInput.options[i].text) {
                    provincieInput.options[i].setAttribute("selected", true);
                }
            }
            emailChange.value = user["email"]
        }).catch(function (reason) {
        console.log(reason)
    });

    /**
     *  Biografie word hier opgeslagen
     *  **/
    const biografie = document.querySelector(".bio-text");
    let count = document.querySelector("#count");

    document.querySelector(".edit-icon").addEventListener("click", function () {
        FYSCloud.API.queryDatabase("UPDATE user SET bio=? WHERE id=?", [biografie.value, userId])
            .then(function (edit) {
                alert("Biografie is aangepast!")
                console.log(edit)
            }).catch(function (reden) {
            console.log(reden)
        });
    });
    biografie.addEventListener("input", function () {
        let MAX = 250;
        count.innerHTML = "Max aantal characters: " + (MAX - biografie.value.length);
    });


    /** Update de foto preview als het bestand veranderd **/
    imageInput.addEventListener("change", function () {
        FYSCloud.Utils.getDataUrl(this)
            .then(function (data) {
                if (data.isImage) {
                    updateProfielPreview(data.url);
                } else {
                    updateProfielPreview();
                }
            }).catch(function (reason) {
            console.log(reason);
        });
    });

    /** Upload het bestand naar de FYSCloud wanneer de file veranderd **/
    imageInput.addEventListener("change", function () {
        FYSCloud.Utils.getDataUrl(imageInput)
            .then(function (data) {
                FYSCloud.API.uploadFile("profiel-" + userId + ".png", data.url, true)
                    .then(function (data1) {
                        FYSCloud.API.queryDatabase("UPDATE user SET profile_picture =? WHERE id =?", [data1, userId])
                            .then(function (data2) {
                                console.log(data2)
                            }).catch(function (reason2) {
                            console.log(reason2)
                        });
                        console.log(data1)
                        alert("Image is ge-upload!")

                    }).catch(function (reason1) {
                    console.log(reason1);
                });
            })
            .catch(function (reason) {
                console.log(reason);
            });
    });

    /**
     *  Update de foto wanneer pagina word geladen
     *  **/
    FYSCloud.API
        .fileExists("profiel-" + userId + ".png")
        .then(function (exists) {
            if (exists) {
                updateProfielPreview(environmentUrl + "uploads/profiel-" + userId + ".png");
            } else {
                updateProfielPreview(environmentUrl + "uploads/default.png");
            }
        });

    function updateProfielPreview(url) {
        if (url) {
            uploadedImage.src = url;
        } else {
            uploadedImage.style.display = "none";
        }
    }

    /**
     * Lijst van interesses word aangemaakt en uit de database gehaald.
     * **/
    const optionOneCreate = document.createElement("option")
    selectOne.options.add(optionOneCreate, 1)

    const optionTwoCreate = document.createElement("option")
    selectOne.options.add(optionTwoCreate, 2)

    const optionThreeCreate = document.createElement("option")
    selectOne.options.add(optionThreeCreate, 3)

    const optionFourCreate = document.createElement("option")
    selectOne.options.add(optionFourCreate, 4)

    const optionFiveCreate = document.createElement("option")
    selectOne.options.add(optionFiveCreate, 5)

    const optionSixCreate = document.createElement("option")
    selectOne.options.add(optionSixCreate, 6)

    const optionSevenCreate = document.createElement("option")
    selectOne.options.add(optionSevenCreate, 7)

    const optionEightCreate = document.createElement("option")
    selectOne.options.add(optionEightCreate, 8)
    FYSCloud.API.queryDatabase("SELECT * FROM interest")
        .then(function (interest) {
            const interesse1 = interest[0]
            const interesse2 = interest[1]
            const interesse3 = interest[2]
            const interesse4 = interest[3]
            const interesse5 = interest[4]
            const interesse6 = interest[5]
            const interesse7 = interest[6]
            const interesse8 = interest[7]
            optionOneCreate.text = interesse1["name"]
            optionOneCreate.value = interesse1["name"]

            optionTwoCreate.text = interesse2["name"]
            optionTwoCreate.value = interesse2["name"]

            optionThreeCreate.text = interesse3["name"]
            optionThreeCreate.value = interesse3["name"]

            optionFourCreate.text = interesse4["name"]
            optionFourCreate.value = interesse4["name"]

            optionFiveCreate.text = interesse5["name"]
            optionFiveCreate.value = interesse5["name"]

            optionSixCreate.text = interesse6["name"]
            optionSixCreate.value = interesse6["name"]

            optionSevenCreate.text = interesse7["name"]
            optionSevenCreate.value = interesse7["name"]

            optionEightCreate.text = interesse8["name"]
            optionEightCreate.value = interesse8["name"]
            for (let i = 0; i < selectOne.options.length; i++) {
                let opties = selectOne.options[i].cloneNode(true);
                selectTwo.appendChild(opties)
            }
            for (let i = 0; i < selectOne.options.length; i++) {
                let opties = selectOne.options[i].cloneNode(true);
                selectThree.appendChild(opties)
            }
        });

    /**
     * Update de interesses met opslaan button.
     * **/
    const selectButton = document.querySelector(".btn-interesses");
    selectButton.addEventListener("click", function (e) {
        e.preventDefault();
        if (selectOne.value === selectTwo.value || selectOne.value === selectThree.value || selectTwo.value === selectThree.value) {
            alert("Kies 3 verschillende interesses!")

        } else {
            FYSCloud.API.queryDatabase("UPDATE user SET interest_one=?, interest_two=?, interest_three=? WHERE id=?"
                , [selectOne.value, selectTwo.value, selectThree.value, userId])
                .then(function (interest) {
                    console.log(interest)
                })
            alert("interesses succesvol opgeslagen!")
        }

    });

    /**
     * Query die de gegevens van een vriendschap verzoek weergeeft in de verzoeken lijst.
     * **/
    FYSCloud.API
        .queryDatabase("SELECT id, birth, name, profile_picture, last_name FROM user INNER JOIN friend_request ON id = from_request_id WHERE to_request_id = ?", [userId])
        .then(function (data) {
            for (let i = 0; i < data.length; i++) {
                const user = data[i];
                const date = new Date(user["birth"]);
                const today = new Date();
                const yearOld = today.getFullYear() - date.getFullYear();
                FYSCloud.Utils.fetchAndParseHtml("assets/templates/verzoekenTemplate.html")
                    .then(function (data2) {
                        const verzoek = data2[0];
                        verzoek.querySelector("#verzoekImage").src = user["profile_picture"];
                        verzoek.querySelector("#verzoekNaam").innerHTML = user["name"] + " " + user["last_name"];
                        verzoek.querySelector(".smallcard-font").innerHTML = `${yearOld}` + " " + "jaar";
                        verzoek.querySelector("#verzoekImage").addEventListener("click", function () {
                            FYSCloud.URL.redirect("profiel_match.html", {
                                id: user.id
                            })
                        })
                        document.querySelector("#modalVerzoeken").appendChild(verzoek)


                        const accept = verzoek.querySelector("#verzoekAccept");
                        const verwijder = verzoek.querySelector("#verzoekDelete");

                        accept.addEventListener("click", event => {
                            removeFromList(event)
                            FYSCloud.API.queryDatabase("INSERT INTO friends (user_id_me, user_id_friend) VALUES (?,?)", [userId, user.id])
                                .then(function (friend) {
                                    console.log(friend)
                                })
                            FYSCloud.API.queryDatabase("INSERT INTO friends (user_id_me, user_id_friend) VALUES (?,?)", [user.id, userId])
                                .then(function (friend) {
                                    console.log(friend)
                                })
                            FYSCloud.API.queryDatabase("DELETE FROM friend_request WHERE to_request_id = ? AND from_request_id = ? ", [userId, user.id])
                                .then(function (verwijder) {
                                    console.log(verwijder)
                                })
                            alert("U heeft een nieuwe vriend!")
                        });
                        verwijder.addEventListener("click", event => {
                            removeFromList(event)
                            FYSCloud.API.queryDatabase("DELETE FROM friend_request WHERE to_request_id = ? AND from_request_id = ? ", [userId, user.id])
                                .then(function (verwijder) {
                                    console.log(verwijder)
                                })
                        })
                        console.log(data2)
                    }).catch(function (reason2) {
                    console.log(reason2)
                })
            }
            console.log(data)
        }).catch(function (reason) {
        console.log(reason)
    });

    /**
     * Query die de gegevens van een vriend weergeeft in de vriendenlijst.
     * **/
    FYSCloud.API.queryDatabase("SELECT id, birth, name, profile_picture, last_name FROM user INNER JOIN friends ON id = user_id_friend WHERE user_id_me = ?", [userId])
        .then(function (data) {
            for (let i = 0; i < data.length; i++) {
                const user = data[i];

                /** Template voor de friend card layout. **/
                FYSCloud.Utils.fetchAndParseHtml("assets/templates/vriendenTemplate.html")
                    .then(function (data3) {
                        const vriend = data3[0];
                        const date = new Date(user["birth"]);
                        const today = new Date();
                        const yearOld = today.getFullYear() - date.getFullYear();
                        const profielInzien = vriend.querySelector("#profielInzien");
                        const deleteFriend = vriend.querySelector("#vriendVerwijder");

                        vriend.querySelector("#vriendImage").src = user["profile_picture"];
                        vriend.querySelector("#vriendNaam").innerHTML = user["name"] + " " + user["last_name"];
                        vriend.querySelector(".smallcard-font").innerHTML = `${yearOld}` + " " + "jaar";

                        profielInzien.addEventListener("click", function () {
                            FYSCloud.URL.redirect("profiel_match.html", {
                                id: user.id
                            });
                        });

                        deleteFriend.addEventListener("click", event => {
                            if (confirm("Weet je zeker dat je deze vriend wilt verwijderen?")) {
                                FYSCloud.API.queryDatabase("DELETE FROM friends WHERE user_id_me=? AND user_id_friend=?", [userId, user.id])
                                    .then(function (friend) {
                                        console.log(friend)
                                    });
                                FYSCloud.API.queryDatabase("DELETE FROM friends WHERE user_id_me=? AND user_id_friend=?", [user.id, userId])
                                    .then(function (friend1) {
                                        console.log(friend1)
                                    });
                                removeFromList(event);
                                alert("vriend verwijderd!");
                            } else {

                            }
                        })
                        console.log(data3)
                        document.querySelector("#modalFriends").appendChild(vriend);
                    });
            }
        });

    /** Gegevens van de ingelogde user worden hier uit de database gehaald. **/
    FYSCloud.API
        .queryDatabase("SELECT birth, name, profile_picture, last_name, state, email, bio, interest_one, interest_two, interest_three, privacy FROM user WHERE id =?", [userId])
        .then(function (data) {
            const user = data[0];
            const date = new Date(user["birth"]);
            const today = new Date();
            const yearOld = today.getFullYear() - date.getFullYear();
            let dateString = user["birth"].split('T');
            ageChange.value = dateString[0];
            name.innerHTML = user["name"] + " " + user["last_name"] + ", " + `${yearOld}`;
            provincie.innerHTML = user["state"];
            email.innerHTML = user["email"];
            biografie.innerHTML = user["bio"];
            uploadedImage.src = user["profile_picture"];

            selectOne.options[0].setAttribute("selected", true);
            for (let i = 0; i < selectOne.options.length; i++) {
                if (user["interest_one"] === selectOne.options[i].text) {
                    selectOne.options[i].setAttribute("selected", true);
                    selectOne.options[0].removeAttribute("selected");
                }
            }
            selectTwo.options[0].setAttribute("selected", true);
            for (let i = 0; i < selectTwo.options.length; i++) {
                if (user["interest_two"] === selectTwo.options[i].text) {
                    selectTwo.options[i].setAttribute("selected", true);
                    selectTwo.options[0].removeAttribute("selected");
                }
            }
            selectThree.options[0].setAttribute("selected", true);
            for (let i = 0; i < selectThree.options.length; i++) {
                if (user["interest_three"] === selectThree.options[i].text) {
                    selectThree.options[i].setAttribute("selected", true);
                    selectThree.options[0].removeAttribute("selected");
                }
            }
            if (user["privacy"] === 2) {
                document.querySelector("#radio01").setAttribute("checked", "checked");
                document.querySelector("#radio02").removeAttribute("checked");
            } else if (user["privacy"] === 0) {
                document.querySelector("#radio02").setAttribute("checked", "checked");
                document.querySelector("#radio01").removeAttribute("checked");
            }

            console.log(data);
        }).catch(function (reason) {
        console.log(reason);
    });
});


/** Een functie die vrienden en verzoeken verwijdert uit de overlay lijst **/
function removeFromList(event) {
    if (event.target.parentElement.parentElement.classList.contains("card")) {
        event.target.parentElement.parentElement.remove();
    }
}

/**
 * Functie die 3 verschillende overlays aanmaakt.
 * **/
function allModals() {
    let modal = document.querySelector("#myModal");
    let secondModal = document.querySelector("#mySecondModal");
    let thirdModal = document.querySelector("#myThirdModal");
    let span = document.querySelector(".close");
    let spanSecond = document.querySelector(".closeSecond");
    let spanThird = document.querySelector(".closeThird");

    /** Overlay vriendschap verzoeken. **/
        // When the user clicks on the button, open the modal
    let btn = document.querySelector("#myBtn");
    btn.addEventListener("click", function () {
        modal.style.display = "block";
        document.body.style.overflowY = "hidden";
    })

    // When the user clicks on X, close the modal
    span.addEventListener("click", function () {
        modal.style.display = "none";
        document.body.style.overflowY = "auto";
    })

    /** Overlay vriendenlijst. **/
    let btnTwo = document.querySelector("#mySecondBtn");
    btnTwo.addEventListener("click", function () {
        secondModal.style.display = "block";
        document.body.style.overflowY = "hidden";
    })
    spanSecond.addEventListener("click", function () {
        secondModal.style.display = "none";
        document.body.style.overflowY = "auto";
    })

    /** Overlay voor account privacy. **/
    let btnThree = document.querySelector("#myThirdBtn");
    btnThree.addEventListener("click", function () {
        thirdModal.style.display = "block";
        document.body.style.overflowY = "hidden";
    })
    spanThird.addEventListener("click", function () {
        thirdModal.style.display = "none";
        document.body.style.overflowY = "auto";
    })

    /** Twee buttons die de account van de user op private (0) of public (2) zet. **/
    let yesButton = document.querySelector("#radio01");
    let noButton = document.querySelector("#radio02");
    yesButton.addEventListener("change", function () {
        FYSCloud.API.queryDatabase("UPDATE user SET privacy = 2 WHERE id=?", [FYSCloud.Session.get("userId")])
            .then(function (data) {
                console.log(data)
            }).catch(function (reason) {
            console.log(reason)
        })
    });
    noButton.addEventListener("change", function () {
        FYSCloud.API.queryDatabase("UPDATE user SET privacy = 0  WHERE id=?", [FYSCloud.Session.get("userId")])
            .then(function (data) {
                console.log(data)
            }).catch(function (reason) {
            console.log(reason)
        })
    });

}

/**
 * Error wanneer je niet ingelogd bent en je komt toch bij deze pagina
 */
function checkIngelogd() {
    if (FYSCloud.Session.get("userId")) {

    } else {
        location.href = "404.html";
    }
}

/**
 * Functie die een icoontje aanmaakt en toevoegd aan de profielpagina als die is verified
 * **/
function verified() {
    const verifyIcon = document.createElement("i");
    verifyIcon.setAttribute("class", " fa-solid fa-circle-check");
    const verifySpan = document.querySelector(".verified");
    FYSCloud.API.queryDatabase("SELECT verified FROM user WHERE id = ?", [FYSCloud.Session.get("userId")])
        .then(function (data) {
            const verify = data[0]
            if (verify["verified"] === 1) {
                verifySpan.appendChild(verifyIcon);
            }
        }).catch(function (reason) {
        console.log(reason)
    });
}




