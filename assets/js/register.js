const passwordField = document.querySelector("#placeHolerPassword")
const eyeIcon0 = document.querySelector("#eye0")
const passwordFieldRepeat = document.querySelector("#placeHolerPasswordRepeat");
const eyeIcon= document.querySelector("#eye");

eyeIcon.addEventListener("click", function(){
    this.classList.toggle("bi-eye");
    const type = passwordFieldRepeat.getAttribute("type") === "password" ? "text" : "password";
    passwordFieldRepeat.setAttribute("type", type);
})


eyeIcon0.addEventListener("click", function(){
    this.classList.toggle("bi-eye");
    const type = passwordField.getAttribute("type") === "password" ? "text" : "password";
    passwordField.setAttribute("type", type);
})
