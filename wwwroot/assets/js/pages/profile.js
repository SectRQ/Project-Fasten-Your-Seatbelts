
document.addEventListener("DOMContentLoaded", function () {
    const name = document.querySelector("#name-1");
    const provincie = document.querySelector("#staat");
    const email = document.querySelector("#profiel-mail")


    FYSCloud.API.queryDatabase("SELECT id, birth, name, last_name, state, email, TIMESTAMPDIFF(YEAR, birth, CURRENT_DATE()) AS age FROM user")
        .then(function (data) {
            let user = FYSCloud.Session.get(data.id);
            name.innerHTML = user["name"] + " " + user["last_name"] + ", " + user["age"];
            provincie.innerHTML = user["state"]
            email.innerHTML = user["email"]
            console.log(data);
            console.log(user)
        }).catch(function (reason) {
        console.log(reason);
    });
    const imageInput = document.querySelector("#profilePicture");
    const uploadedImage = document.getElementById("profilePreview");


    //Update de foto wanneer pagina word geladen
    FYSCloud.API
        .fileExists("profiel.png")
        .then(function (exists){
            if (exists){
                updateProfilePreview(environmentUrl + "uploads/profiel.png");
            } else {
                updateProfilePreview();
            }
        });

    //Update de foto preview als het bestand veranderd
    imageInput.addEventListener("change", function () {
        FYSCloud.Utils.getDataUrl(this)
            .then(function (data) {
                if (data.isImage) {
                    updateProfilePreview(data.url);
                } else {
                    updateProfilePreview();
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
    function updateProfilePreview(url) {
        const previewElement = uploadedImage;
        if (url) {
            previewElement.src = url;
            previewElement.style.display = "block";
        } else {
            previewElement.style.display = "none";
        }
    }
    document.querySelector(".edit-icon").addEventListener("click", editButton);
    function editButton(){
        const bioClass = document.getElementsByClassName("bio-text");
        const text = document.createElement("textarea")
        bioClass.appendChild(text)
        console.log("edit")
    }

});


// FYSCloud.API
//     .fileExists("profiel.png")
//     .then(function (exists){
//         if (exists){
//             updateProfilePreview(environmentUrl + "uploads/profiel.png");
//         } else {
//             updateProfilePreview();
//         }
//     });


//     FYSCloud.API
//         .fileExists(
//             uploadedImage
//     ).then(function(exists) {
//         if (exists) {
//             updateProfilePreview(environmentUrl);
//         } else{
//             updateProfilePreview();
//         }
//         console.log(data);
//     }).catch(function(reason) {
//         console.log(reason);
//     });
// });
//
//
// //Upload the file to the FYS.Cloud
// document.querySelector("#file").addEventListener("click", async function () {
//     try {
//         const dataUrl = await FYSCloud.Utils.getDataUrl("#file");
//         const result = await FYSCloud.API.uploadFile(uploadedImage, dataUrl.url, true);
//
//         console.log(result);
//
//         alert("OK");
//     } catch (reason) {
//         console.log(reason);
//     }
// });
//
//

//
// // //Update de afbeelding als bestand veranderd
// document.querySelector("#file").addEventListener("change", async function () {
//     try {
//         const dataUrl = await FYSCloud.Utils.getDataUrl(this);
//
//         if (dataUrl.isImage) {
//             updateProfilePreview(dataUrl.url);
//         } else {
//             updateProfilePreview();
//         }
//     } catch (reason) {
//         console.log(reason);
//     }
// });


// uploadedImage.addEventListener("click",() =>imageInput.click ());
// imageInput.addEventListener("change",() =>{
//     let file = imageInput.files[0];
//     let reader = new FileReader();
//     reader.onload = function (){
//         uploadedImage.src = reader.result;
//     }
//     reader.readAsDataURL(file);
// });


// FYSCloud.Utils.getDataUrl(imageInput)
//     .then(function (data){
//         FYSCloud.API.uploadFile(
//             "profile.png",
//             data.url,
//             true
//         ).then(function (data){
//             console.log(data)
//         }).catch(function (reason){
//             console.log(reason);
//         })
//     }).catch(function (reason){
//         console.log(reason);
// });
// FYSCloud.Utils
//     .getDataUrl("#file")
//     .then(function(data) {
//         if(data.isImage) {
//             document.querySelector("#profile-pic").src = data.url;
//         }
//     }).catch(function(reason) {
//     console.log(reason);
// });


// "Zwemmen", "Musea", "Wandelen", "Fotografie",
//     "Dieren bekijken", "Strand", "Nationale parken","Spellen", "Films")

/**
 * hash: registratie
 * mysql SHA functie SHA(?)
 * uitlog functie: registratie
 *
 * let huisdier = 0
 * if (huisdier.checked){
 *     brengtHuisdier = 1
 *
 * let userId = data.insertId
 * FYSCloud.Session.set("gebruikerId", aangemaakteUserId)
 * FYSCloud.URL.redirect("gebruiker.html")
 *
 * let gebruikerId = FYSCloud.Session.get("gebruikerId", 0)
 * if (gebruikerId === 0){
 *     alert("niet ingelogd")
 * let gebruiker = data[0]
 * queryString
 * }
 * }**/
