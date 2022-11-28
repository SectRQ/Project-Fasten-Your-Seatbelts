
// let imageInput = document.querySelector("#file");
// let uploadedImage = document.getElementById("profile-pic");

//Update de afbeelding wnr pagina word geladen
document.addEventListener("DOMContentLoaded", function (){
    FYSCloud.API
        .fileExists(
            "profile.dat"
    ).then(function(exists) {
        if (exists) {
            updateProfilePreview(environmentUrl + "uploads/profile.dat");
        } else{
            updateProfilePreview();
        }
        console.log(data);
    }).catch(function(reason) {
        console.log(reason);
    });
});


//Upload the file to the FYS.Cloud
document.querySelector("#file").addEventListener("click", async function () {
    try {
        const dataUrl = await FYSCloud.Utils.getDataUrl("#file");
        const result = await FYSCloud.API.uploadFile("profile.dat", dataUrl.url, true);

        console.log(result);

        alert("OK");
    } catch (reason) {
        console.log(reason);
    }
});


function updateProfilePreview(url) {
    const previewElement = document.querySelector("#profile-pic");
    if (url) {
        previewElement.src = url;
        previewElement.style.display = "block";
    }
    else {
        previewElement.style.display = "none";
    }
}

//Update de afbeelding als bestand veranderd
document.querySelector("#file").addEventListener("change", async function () {
    try {
        const dataUrl = await FYSCloud.Utils.getDataUrl(this);

        if (dataUrl.isImage) {
            updateProfilePreview(dataUrl.url);
        } else {
            updateProfilePreview();
        }
    } catch (reason) {
        console.log(reason);
    }
});






// uploadedImage.addEventListener("click",_=>imageInput.click ());
//
// imageInput.addEventListener("change",_=>{
//     let file = imageInput.files[0];
//     let reader = new FileReader();
//     reader.onload = function (){
//         uploadedImage.src = reader.result;
//     }
//     reader.readAsDataURL(file);
// });

// FYSCloud.API.uploadFile(imageInput, dataUrl, true)
// FYSCloud.Utils
//     .getDataUrl(imageInput)
//     .then(function (data){
//         FYSCloud.API.uploadFile(
//             "test.png",
//             data.url, true).then(function (data){
//                 console.log(data)
//         }).catch(function (reason){
//             console.log(reason);
//         })
//     }).catch(function (reason){
//         console.log(reason);
// });
// "Zwemmen", "Musea", "Wandelen", "Fotografie",
//     "Dieren bekijken", "Strand", "Nationale parken","Spellen", "Films")
