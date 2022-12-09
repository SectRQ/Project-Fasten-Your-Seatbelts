document.addEventListener("DOMContentLoaded", function () {
    const name = document.querySelector("#name-1");
    const provincie = document.querySelector("#staat");
    const email = document.querySelector("#profiel-mail");
    const imageInput = document.querySelector("#profilePicture");
    const uploadedImage = document.querySelector("#profilePreview");
    const userId = FYSCloud.Session.get("userId")
    console.log(userId)

    FYSCloud.API.queryDatabase("SELECT id, birth, name, profile_picture, last_name, state, email, bio, TIMESTAMPDIFF(YEAR, birth, CURRENT_DATE()) AS age FROM user WHERE id =?",[userId])
        .then(function (data) {
            const user = data[0];
            name.innerHTML = user["name"] + " " + user["last_name"] + ", " + user["age"];
            provincie.innerHTML = user["state"]
            email.innerHTML = user["email"]
            biografie.innerHTML = user["bio"]
            uploadedImage.src = user["profile_picture"]
            console.log(data);
        }).catch(function (reason) {
        console.log(reason);
    });

    let nameChange = document.querySelector("#naam")
    const lastNameChange = document.querySelector("#achternaam")
    const ageChange = document.querySelector("#leeftijd")
    const emailChange = document.querySelector("#mail")
    document.querySelector("#button-change").addEventListener("click", function (){
        FYSCloud.API.queryDatabase("UPDATE user SET name =?, last_name =?, birth =?, email =? WHERE id =?",
            [nameChange.value, lastNameChange.value, ageChange.value, emailChange.value, userId])
            .then(function (data){
                alert('Bevestigd!')
                console.log(data)
            }).catch(function (reason){
                console.log(reason)
        })
    })

    const biografie = document.querySelector(".bio-text");
    document.querySelector(".edit-icon").addEventListener("click", function (){
        FYSCloud.API.queryDatabase("UPDATE user SET bio=? WHERE id=?", [biografie.value, userId])
            .then(function (edit){
                alert("Biografie is aangepast!")
                console.log(edit)
            }).catch(function (reden){
            console.log(reden)
        })
    })

    // Update de foto wanneer pagina word geladen
    FYSCloud.API
        .fileExists("profiel-"+userId+".png")
        .then(function (exists){
            if (exists){
                updateProfielPreview(environmentUrl + "uploads/profiel-"+userId+".png");
            } else {
                updateProfielPreview(environmentUrl + "uploads/no-image-available.jpeg");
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
    //Upload het bestand naar de FYSCloud
    document.querySelector("#profileButton").addEventListener("click", function () {
        FYSCloud.Utils.getDataUrl(imageInput)
            .then(function (data) {
                FYSCloud.API.uploadFile("profiel-"+userId+".png", data.url, true)
                    .then(function (data1) {
                    FYSCloud.API.queryDatabase("UPDATE user SET profile_picture =? WHERE id =?",[data1, userId])
                        .then(function (data2){
                            console.log(data2)
                        }).catch(function (reason2){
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
    // document.querySelector('.btn-friend').addEventListener('click', function (){
    // })

    // Get the modal
    let modal = document.getElementById("myModal");

// Get the button that opens the modal
    let btn = document.getElementById("myBtn");

// Get the <span> element that closes the modal
    let span = document.getElementsByClassName("close")[0];

// When the user clicks on the button, open the modal
    btn.onclick = function() {
        modal.style.display = "block";
    }

// When the user clicks on <span> (x), close the modal
    span.onclick = function() {
        modal.style.display = "none";
    }

// When the user clicks anywhere outside of the modal, close it
    window.onclick = function(event) {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    }


    // const down = document.getElementsByTagName("option")
    // FYSCloud.API.queryDatabase("SELECT name FROM interest ")
    //     .then(function (data){
    //         const up = data[0];
    //         down.innerHTML = up["name"]
    //     }).catch(function (reason){
    //         console.log(reason)
    // })


    // Functie voor de foto preview
    function updateProfielPreview(url) {
        const previewElement = uploadedImage;
        if (url) {
            previewElement.src = url;
        } else {
            previewElement.style.display = "none";
        }
    }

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




