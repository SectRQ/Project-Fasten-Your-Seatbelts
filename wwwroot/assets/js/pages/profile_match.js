document.addEventListener("DOMContentLoaded", function (){
    const name = document.querySelector("#name-1");
    const provincie = document.querySelector("#staat")
    const email = document.querySelector("#profiel-mail");
    const uploadedImage = document.querySelector("#profilePreview");
    const biografie = document.querySelector(".bio-text")
    const interest1 = document.querySelector(".it1")
    const interest2 = document.querySelector(".it2")
    const interest3 = document.querySelector(".it3")

    const matchId = FYSCloud.URL.queryString("id")
    if(!matchId) {
        FYSCloud.URL.redirect("travelers.html");

        return;
    }
    console.log(matchId)

    FYSCloud.API.queryDatabase("SELECT id, birth, name, profile_picture, last_name, state, email, bio, interest_one, interest_two, interest_three, TIMESTAMPDIFF(YEAR, birth, CURRENT_DATE()) AS age FROM user WHERE id=?", [matchId])
        .then(function (data){
            const match = data[0]
            name.innerHTML = match["name"] + " " + match["last_name"] + ", " + match["age"];
            provincie.innerHTML = match["state"];
            email.innerHTML = match["email"]
            biografie.innerHTML = match["bio"]
            uploadedImage.src = match["profile_picture"]
            interest1.innerHTML = match["interest_one"]
            interest2.innerHTML = match["interest_two"]
            interest3.innerHTML = match["interest_three"]

            console.log(data)
        }).catch(function (reason){
            console.log(reason)
    })
})