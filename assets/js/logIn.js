    //Alle html variabelen van de html.
    const placeHolder = document.querySelector('.placeHolerMail');
    const aanmelden = document.querySelector('.aanmeldenProcedure');

    loadEventlisteners();

    function loadEventlisteners() {
     aanmelden.addEventListener('submit', aanMelden)
    }
    //Het alert bericht laten komen bij geen invoer.
    function aanMelden(e){
        if (placeHolder.value === ' ') {
            alert('U moet uw gegevens invullen');
        }

        e.preventDefault();
    }
