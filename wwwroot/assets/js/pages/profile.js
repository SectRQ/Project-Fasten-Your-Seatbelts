document.addEventListener("DOMContentLoaded", function () {
    const name = document.querySelector("#name-1");
    const provincie = document.querySelector("#staat");
    const email = document.querySelector("#profiel-mail")
    const userId = FYSCloud.Session.get("userId")
    console.log(userId)

    FYSCloud.API.queryDatabase("SELECT id, birth, name, last_name, state, email, TIMESTAMPDIFF(YEAR, birth, CURRENT_DATE()) AS age FROM user WHERE id =?",[userId])
        .then(function (data) {
            const user = data[0];
            name.innerHTML = user["name"] + " " + user["last_name"] + ", " + user["age"];
            provincie.innerHTML = user["state"]
            email.innerHTML = user["email"]
            console.log(data);
        }).catch(function (reason) {
        console.log(reason);
    });
    const imageInput = document.querySelector("#profilePicture");
    const uploadedImage = document.querySelector("#profilePreview");



    //Update de foto wanneer pagina word geladen
    FYSCloud.API
        .fileExists("profiel.png")
        .then(function (exists){
            if (exists){
                updateProfielPreview(environmentUrl + "uploads/profiel.png");
            } else {
                updateProfielPreview();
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
            })
            .catch(function (reason) {
                console.log(reason);
            });
    });
    //Upload het bestand naar de FYSCloud
    document.querySelector("#profileButton").addEventListener("click", function () {
        FYSCloud.Utils
            .getDataUrl(imageInput)
            .then(function (data) {
                FYSCloud.API.uploadFile(
                    "profiel.png",
                    data.url,
                    true
                ).then(function (data1) {
                    // FYSCloud.API.queryDatabase("INSERT INTO user (image) values ('https://mockup-is106-4.fys.cloud/uploads/profiel.png') WHERE id = ?", [userId])
                    //     .then(function (data2){
                    //         console.log(data2)
                    //     }).catch(function (reason2){
                    //         console.log(reason2)
                    // });
                    console.log(data1)
                    alert("Image is ge-upload!")

                }).catch(function (reason1) {
                    console.log(reason1);
                });
            }).catch(function (reason) {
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
});

// edit button voor biografie
// const biografie = document.getElementsByClassName("bio-text");
// const editButton = document.getElementsByClassName("edit-icon")
// editButton.addEventListener("click", function (){
//     biografie.contentEditable = true;
// })


