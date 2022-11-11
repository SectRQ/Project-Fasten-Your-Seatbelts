






const passwordField = document.querySelector("#placeHolerPassword");
const eyeIcon= document.querySelector("#eye");

eyeIcon.addEventListener("click", function(){
    this.classList.toggle("fa-eye-slash");
    const type = passwordField.getAttribute("type") === "password" ? "text" : "password";
    passwordField.setAttribute("type", type);
})


    // //Alle html variabelen van de html.
    // const placeHolder = document.querySelector('.placeHolerMail');
    // const aanmelden = document.querySelector('.aanmeldenProcedure');
    //
    // loadEventlisteners();
    //
    // function loadEventlisteners() {
    //  aanmelden.addEventListener('submit', aanMelden)
    // }
    // //Het alert bericht laten komen bij geen invoer.
    // function aanMelden(e){
    //     if (placeHolder.value === ' ') {
    //         alert('U moet uw gegevens invullen');
    //     }
    //
    //     e.preventDefault();
    // }
    //
    //
    // const togglePassword = document.querySelector("#togglePassword");
    // const password = document.querySelector(".placeHolerPassword");
    //
    // togglePassword.addEventListener("click", function () {
    //     // toggle the type attribute
    //     const type = password.getAttribute("type") === "password" ? "text" : "password";
    //     password.setAttribute("type", type);
    //
    //     // toggle the icon
    //     this.classList.toggle("bi-eye");
    // });
    //
    // // prevent form submit
    // const form = document.querySelector("form");
    // form.addEventListener('submit', function (e) {
    //     e.preventDefault();
    // });
