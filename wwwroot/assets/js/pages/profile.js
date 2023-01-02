document.addEventListener("DOMContentLoaded", function () {
    chekIngelogd();
    verified();
    const name = document.querySelector("#name-1");
    const provincie = document.querySelector("#staat")
    const email = document.querySelector("#profiel-mail");
    const imageInput = document.querySelector("#profilePicture");
    const uploadedImage = document.querySelector("#profilePreview");
    let selectThree = document.querySelector(".select3");
    let selectTwo = document.querySelector(".select2");
    let selectOne = document.querySelector(".select1");

    const userId = FYSCloud.Session.get("userId");
    console.log(userId)


    let nameChange = document.querySelector("#naam");
    let lastNameChange = document.querySelector("#achternaam");
    let ageChange = document.querySelector("#leeftijd");
    let emailChange = document.querySelector("#mail");
    let provincieInput = document.querySelector(".input-provincie");

    // Gegevens update
    document.querySelector("#button-change").addEventListener("click", function () {
        FYSCloud.API.queryDatabase("UPDATE user SET name =?, last_name =?, birth =?, email =?, state =? WHERE id =?",
            [nameChange.value, lastNameChange.value, ageChange.value, emailChange.value, provincieInput.value, userId])
            .then(function (data) {
                alert('Aanpassingen bevestigd!')
                console.log(data)
            }).catch(function (reason) {
            console.log(reason)
        })
    })
    // gegevens van te voren in input van user
    FYSCloud.API.queryDatabase("SELECT name, last_name, birth, email, state FROM user WHERE id=?", [userId])
        .then(function (data) {
            console.log(data);
            const user = data[0]
            nameChange.value = user["name"]
            lastNameChange.value = user["last_name"]
            ageChange.value = user["birth"]
            for (let i = 0; i < provincieInput.options.length; i++) {
                if (user["state"] === provincieInput.options[i].text) {
                    provincieInput.options[i].setAttribute("selected", true);
                }
            }
            emailChange.value = user["email"]
        }).catch(function (reason) {
        console.log(reason)
    })
    // Biografie update
    const biografie = document.querySelector(".bio-text");
    document.querySelector(".edit-icon").addEventListener("click", function () {
        FYSCloud.API.queryDatabase("UPDATE user SET bio=? WHERE id=?", [biografie.value, userId])
            .then(function (edit) {
                alert("Biografie is aangepast!")
                console.log(edit)
            }).catch(function (reden) {
            console.log(reden)
        })
    })

    // Update de foto wanneer pagina word geladen
    FYSCloud.API
        .fileExists("profiel-" + userId + ".png")
        .then(function (exists) {
            if (exists) {
                updateProfielPreview(environmentUrl + "uploads/profiel-" + userId + ".png");
            } else {
                updateProfielPreview(environmentUrl + "uploads/default.png");
            }
        });

    //Update de foto preview als het bestand veranderd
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
    //Upload het bestand naar de FYSCloud wanneer de file veranderd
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

    const selectButton = document.querySelector(".btn-interesses");
    selectButton.addEventListener("click", function (e) {
        if (!selectOne.value || !selectTwo.value || !selectThree.value) {
            return alert("Kies alle 3 de interesses! Voor verandering selecter huidige interesse opnieuw.")

        }
        FYSCloud.API.queryDatabase("UPDATE user SET interest_one=?, interest_two=?, interest_three=? WHERE id=?"
            , [selectOne.value, selectTwo.value, selectThree.value, userId])
            .then(function (interest) {
                console.log(interest)
            })
        alert("interesses succesvol opgeslagen!")

    })

    let modal = document.querySelector("#myModal");
    let secondModal = document.querySelector("#mySecondModal")
    let span = document.querySelector(".close");
    let spanSecond = document.querySelector(".closeSecond");

// When the user clicks on the button, open the modal
    let btn = document.querySelector("#myBtn");
    btn.addEventListener("click", function () {
        modal.style.display = "block";
        document.body.style.overflowY = "hidden";
    })

    // When the user clicks on (x), close the modal
    span.addEventListener("click", function () {
        modal.style.display = "none";
        document.body.style.overflowY = "auto";
    })

    let btnTwo = document.querySelector("#mySecondBtn");
    btnTwo.addEventListener("click", function () {
        secondModal.style.display = "block";
        document.body.style.overflowY = "hidden";
    })
    spanSecond.addEventListener("click", function () {
        secondModal.style.display = "none";
        document.body.style.overflowY = "auto";
    })

    FYSCloud.API
        .queryDatabase("SELECT id, birth, name, profile_picture, last_name,TIMESTAMPDIFF(YEAR, birth, CURRENT_DATE()) AS age FROM user INNER JOIN friend_request ON id = from_request_id WHERE to_request_id = ?", [userId])
        .then(function (data) {
            for (let i = 0; i < data.length; i++) {
                const user = data[i];

                FYSCloud.Utils.fetchAndParseHtml("assets/templates/verzoekenTemplate.html")
                    .then(function (data2) {
                        const verzoek = data2[0];
                        verzoek.querySelector("#verzoekImage").src = user["profile_picture"];
                        verzoek.querySelector("#verzoekNaam").innerHTML = user["name"] + " " + user["last_name"];
                        verzoek.querySelector(".smallcard-font").innerHTML = user["age"] + " " + "jaar";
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
    })
    FYSCloud.API.queryDatabase("SELECT id, birth, name, profile_picture, last_name,TIMESTAMPDIFF(YEAR, birth, CURRENT_DATE()) AS age FROM user INNER JOIN friends ON id = user_id_friend WHERE user_id_me = ?", [userId])
        .then(function (data) {
            for (let i = 0; i < data.length; i++) {
                const user = data[i]
                FYSCloud.Utils.fetchAndParseHtml("assets/templates/vriendenTemplate.html")
                    .then(function (data3) {
                        const vriend = data3[0];
                        vriend.querySelector("#vriendImage").src = user["profile_picture"];
                        vriend.querySelector("#vriendNaam").innerHTML = user["name"] + " " + user["last_name"];
                        vriend.querySelector(".smallcard-font").innerHTML = user["age"] + " " + "jaar";
                        document.querySelector("#modalFriends").appendChild(vriend)

                        const profielInzien = vriend.querySelector("#profielInzien");
                        const deleteFriend = vriend.querySelector("#vriendVerwijder");

                        profielInzien.addEventListener("click", function () {
                            FYSCloud.URL.redirect("profiel_match.html", {
                                id: user.id
                            })
                        })
                        deleteFriend.addEventListener("click", event => {
                            if (confirm("Weet je zeker dat je deze vriend wilt verwijderen?")) {
                                FYSCloud.API.queryDatabase("DELETE FROM friends WHERE user_id_me=? AND user_id_friend=?", [userId, user.id])
                                    .then(function (friend) {
                                        console.log(friend)
                                    })
                                FYSCloud.API.queryDatabase("DELETE FROM friends WHERE user_id_me=? AND user_id_friend=?", [user.id, userId])
                                    .then(function (friend1) {
                                        console.log(friend1)
                                    })
                                removeFromList(event)
                                alert("vriend verwijderd!")
                            } else {
                                // doe niks als vriend niet verwijderd word
                            }
                        })
                        console.log(data3)

                    })
            }
        })
    FYSCloud.API
        .queryDatabase("SELECT birth, name, profile_picture, last_name, state, email, bio, interest_one, interest_two, interest_three, TIMESTAMPDIFF(YEAR, birth, CURRENT_DATE()) AS age FROM user WHERE id =?", [userId])
        .then(function (data) {
            const user = data[0];
            let dateString = user["birth"].split('T')
            ageChange.value = dateString[0]
            name.innerHTML = user["name"] + " " + user["last_name"] + ", " + user["age"];
            provincie.innerHTML = user["state"]
            email.innerHTML = user["email"]
            biografie.innerHTML = user["bio"]
            uploadedImage.src = user["profile_picture"]
            for (let i = 0; i < selectOne.options.length; i++) {
                if (user["interest_one"] === selectOne.options[i].text) {
                    selectOne.options[i].setAttribute("selected", true);
                    selectOne.options[0].removeAttribute("selected")
                }
            }
            for (let i = 0; i < selectTwo.options.length; i++) {
                if (user["interest_two"] === selectTwo.options[i].text) {
                    selectTwo.options[i].setAttribute("selected", true);
                }
            }
            for (let i = 0; i < selectThree.options.length; i++) {
                if (user["interest_three"] === selectThree.options[i].text) {
                    selectThree.options[i].setAttribute("selected", true);
                }
            }
            console.log(data);
        }).catch(function (reason) {
        console.log(reason);
    });

    function updateProfielPreview(url) {
        const previewElement = uploadedImage;
        if (url) {
            previewElement.src = url;
        } else {
            previewElement.style.display = "none";
        }
    }

    function removeFromList(event) {
        if (event.target.parentElement.parentElement.classList.contains("card")) {
            event.target.parentElement.parentElement.remove();
        }
    }
    // <i class="fa-solid fa-circle-check"></i>


    // <i className="fa-solid fa-circle-check"></i>

// When the user clicks anywhere outside of the modal, close it
//     window.onclick = function(event) {
//         if (event.target === modal) {
//             modal.style.display = "none";
//         }
//     }
    // if (selectOne.value === selectTwo.value === selectThree.value){
    //     alert("Kies verschillende interesses!")
    // }
    // let selectedOption = selectOne.options[selectOne.selectedIndex]
    // selectOne.addEventListener("change", function (){
    //     selectedOption.remove();
    //     selectOne.options.add(selectedOption);
    //
    // })
    // selectOne.addEventListener("change", function (){
    //     selectOne.options.add(selectedOption);
    //
    // })


    // selectTwo.addEventListener("change", function (){
    //     FYSCloud.API.queryDatabase("UPDATE user SET interest_two=? WHERE id=?"
    //         ,[selectTwo.value, userId])
    //         .then(function (interest){
    //             console.log(interest)
    //         })
    // })
    // selectThree.addEventListener("change", function (){
    //     FYSCloud.API.queryDatabase("UPDATE user SET interest_three=? WHERE id=?"
    //         ,[selectThree.value, userId])
    //         .then(function (interest){
    //             console.log(interest)
    //         })
    // })


    // document.querySelector('.btn-friend').addEventListener('click', function (){
    // })

//     // Get the modal
//     let modal = document.getElementById("myModal");
//
// // Get the button that opens the modal
//     let btn = document.getElementById("myBtn");
//
// // Get the <span> element that closes the modal
//     let span = document.getElementsByClassName("close")[0];
//
// // When the user clicks on the button, open the modal
//     btn.onclick = function() {
//         modal.style.display = "block";
//     }
//
// // When the user clicks on <span> (x), close the modal
//     span.onclick = function() {
//         modal.style.display = "none";
//     }
//
// // When the user clicks anywhere outside of the modal, close it
//     window.onclick = function(event) {
//         if (event.target === modal) {
//             modal.style.display = "none";
//         }
//     }


    // const down = document.getElementsByTagName("option")
    // FYSCloud.API.queryDatabase("SELECT name FROM interest ")
    //     .then(function (data){
    //         const up = data[0];
    //         down.innerHTML = up["name"]
    //     }).catch(function (reason){
    //         console.log(reason)
    // })


    // Functie voor de foto preview

    // const nomba1 = document.querySelector("#interest1")
    // const options = ['herfst', 'zomer', 'lente'];
    // options.forEach((element, key) =>{
    //     if (element === 'herfst') {
    //         nomba1[key] = new Option(element, nomba1.options.length, false, false);
    //     }
    //     if (element === 'zomer') {
    //         nomba1[key] = new Option(element, s.options.length, true, false); // Will add the "selected" attribute
    //     }
    //     if (element === 'lente') {
    //         nomba1[key] = new Option(element, s.options.length, false, true); // Just will be selected in "view"
    //     }
    // });


    //Multiple options dropdown
    // const optionMenu = document.querySelector(".select-menu")
    // const selectBtn = optionMenu.querySelector(".select-btn")
    // const options = optionMenu.querySelectorAll(".option")
    // const sBtn_text = optionMenu.querySelector(".sBtn-text");
    //
    // selectBtn.addEventListener("click", function (){
    //     optionMenu.classList.toggle("active")
    //
    // }
    // );
    // options.forEach((option) => {
    //     option.addEventListener("click", () => {
    //         sBtn_text.innerText = option.querySelector(".option-text").innerText;
    //
    //         optionMenu.classList.remove("active");
    //     });
    // });


    // for (let i=0; i<1; i++){
    //     FYSCloud.Utils.FetchAndParseHtml("assets/templates/profileTemplate.html")
    //         .then(function (xhtml){
    //             const interestCard = xhtml[0];
    //
    //         })
    // }


    // edit button voor biografie
    // const biografie = document.querySelector(".bio-text");
    // editIcon.addEventListener("click", function (){
    //     this.classList.toggle("fa-check");
    // })


    // FYSCloud.API.queryDatabase("UPDATE user SET biografie=? WHERE id=?", [userId])
    //     .then(function (edit){
    //         console.log(edit)
    //     }).catch(function (reden){
    //         console.log(reden)
    // })

});

/**
 * Error wanneer je niet ingelogd bent en je komt toch bij deze pagina
 * @author Hakan
 */
function chekIngelogd() {
    if (FYSCloud.Session.get("userId")) {

    } else {
        location.href = "404.html";
    }
}
function verified(){
    const verifyIcon = document.createElement("i");
    verifyIcon.setAttribute("class", " fa-solid fa-circle-check");
    const verifySpan = document.querySelector(".verified");
    FYSCloud.API.queryDatabase("SELECT verified FROM user WHERE id = ?", [FYSCloud.Session.get("userId")])
        .then(function (data){
            const verify = data[0]
            if (verify["verified"] === 1){
                return verifySpan.appendChild(verifyIcon)
            }
        }).catch(function (reason){
        console.log(reason)
    })
}



