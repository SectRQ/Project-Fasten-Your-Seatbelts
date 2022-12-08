document.addEventListener("DOMContentLoaded", function () {
    const name = document.querySelector("#name-1");
    const provincie = document.querySelector("#staat");
    const email = document.querySelector("#profiel-mail");
    const imageInput = document.querySelector("#profilePicture");
    const uploadedImage = document.querySelector("#profilePreview");
    const userId = FYSCloud.Session.get("userId")
    console.log(userId)

    FYSCloud.API.queryDatabase("SELECT id, birth, name, image, last_name, state, email, biografie, TIMESTAMPDIFF(YEAR, birth, CURRENT_DATE()) AS age FROM user WHERE id =?",[userId])
        .then(function (data) {
            const user = data[0];
            name.innerHTML = user["name"] + " " + user["last_name"] + ", " + user["age"];
            provincie.innerHTML = user["state"]
            email.innerHTML = user["email"]
            biografie.innerHTML = user["biografie"]
            console.log(data);
        }).catch(function (reason) {
        console.log(reason);
    });

    document.querySelector("#button-change").addEventListener("click", function (){
        const nameChange = document.querySelector("#naam");
        const lastNameChange = document.querySelector("#achternaam")
        const ageChange = document.querySelector("#leeftijd")
        const email = document.querySelector("#mail")
        FYSCloud.API.queryDatabase("UPDATE user SET name =?, last_name =?, birth =?, email =? WHERE id =?",
            [nameChange.value, lastNameChange.value, ageChange.value, email.value, userId])
            .then(function (data){
                console.log(data)
            }).catch(function (reason){
                console.log(reason)
        })
    })

    const biografie = document.querySelector(".bio-text");
    document.querySelector(".edit-icon").addEventListener("click", function (){
        FYSCloud.API.queryDatabase("UPDATE user SET biografie=? WHERE id=?", [biografie.value, userId])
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
                    FYSCloud.API.queryDatabase("UPDATE user SET image =? WHERE id =?",[data1, userId])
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

    // Functie voor de foto preview
    function updateProfielPreview(url) {
        const previewElement = uploadedImage;
        if (url) {
            previewElement.src = url;
        } else {
            previewElement.style.display = "none";
        }
    }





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




