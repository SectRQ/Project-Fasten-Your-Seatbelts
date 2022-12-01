const name = document.querySelector("#name-1");
const provincie = document.querySelector("#staat");
const email = document.querySelector("#profiel-mail")

//Update the image preview when loading the page
document.addEventListener("DOMContentLoaded", function () {
    FYSCloud.API.queryDatabase("SELECT id, birth, name, last_name, state, email, image, TIMESTAMPDIFF(YEAR, birth, CURRENT_DATE()) AS age FROM user WHERE id = 1")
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
    const uploadedImage = document.getElementById("profilePreview");
    FYSCloud.API
        .fileExists("profiel.png")
        .then(function (exists){
            if (exists){
                updateProfilePreview(environmentUrl + "uploads/profiel.png");
            } else {
                updateProfilePreview();
            }
        });
    //Update the image preview if the file changes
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
    //Upload the file to the FYS.Cloud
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
                }).catch(function (reason1) {
                    console.log(reason1);
                });
            }).catch(function (reason) {
            console.log(reason);
        });
    });

    function updateProfilePreview(url) {
        const previewElement = uploadedImage;
        if (url) {
            previewElement.src = url;
            previewElement.style.display = "block";
        } else {
            previewElement.style.display = "none";
        }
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
