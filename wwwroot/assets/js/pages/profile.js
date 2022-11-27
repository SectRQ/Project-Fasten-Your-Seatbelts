
let imageInput = document.querySelector("#file");
let uploadedImage = document.getElementById("profile-pic");
uploadedImage.addEventListener("click",_=>imageInput.click ());

imageInput.addEventListener("change",_=>{
    let file = imageInput.files[0];
    let reader = new FileReader();
    reader.onload = function (){
        uploadedImage.src = reader.result;
    }
    reader.readAsDataURL(file);
});

