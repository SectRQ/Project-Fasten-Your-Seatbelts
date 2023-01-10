document.addEventListener("DOMContentLoaded", async function () {
    let path = window.location.pathname;


    if (path.includes("admin")) {
        FYSCloud.Utils.fetchAndParseHtml("_sidebar.html")
            .then(function (data) {
                const firstElement = data[0];

                checkLoggedIn(firstElement);

                document.body.insertBefore(firstElement, document.body.firstChild);

                document.querySelector(".logout").addEventListener("click", function () {
                    removeUser();
                })
            })


        FYSCloud.Utils.fetchAndParseHtml("_admin_footer.html")
            .then(function (data) {
                var path = window.location.pathname.split("/").pop();

                if (path === "admin.html") {
                    document.querySelector(".dashboard").classList.add("active");
                }

                if (path === "admin_messages.html") {
                    document.querySelector(".messages").classList.add("active");
                }

                const firstElement = data[0];

                checkLoggedIn(firstElement);

                document.body.appendChild(firstElement);
            });
    } else {
        // Voeg footer toe
        FYSCloud.Utils.fetchAndParseHtml("_footer.html")
            .then(function (data) {
                const firstElement = data[0];

                checkLoggedIn(firstElement);

                document.body.appendChild(firstElement);
            });

        // Voeg header toe
        if (FYSCloud.Session.get("userId")) {
            let authHeader = FYSCloud.Utils.fetchAndParseHtml("_auth_header.html")
                .then(function (data) {
                    const firstElement = data[0];

                    checkLoggedIn(firstElement);

                    document.body.insertBefore(firstElement, document.body.firstChild);

                    let path = window.location.pathname;
                    let page = path.split("/").pop();
                    let links = document.querySelectorAll(".link");

                    links.forEach(function (data) {
                        if (path.includes(data.classList[1])) {
                            document.querySelector("." + data.classList[1]).classList.add("selected");
                        }
                    });

                    let profile = document.querySelector(".profile-name").innerHTML = FYSCloud.Session.get("userName");

                    if (FYSCloud.Session.get("admin")) {
                        let dropdown = document.querySelector(".dropdown-content-v2");
                        let drop = document.createElement("a");
                        drop.setAttribute("data-translate", "header.admin_page");
                        drop.setAttribute("href", "admin.html");
                        dropdown.appendChild(drop);
                        let navbarlinks = document.querySelector(".navbar-links");
                        let li = document.createElement("li");
                        li.className = "navbar-link";
                        let a = document.createElement("a");
                        a.setAttribute("data-translate", "header.admin_page");
                        a.className = "link contact";
                        a.setAttribute("href", "admin.html");
                        document.querySelector(".profileSee").remove();
                        li.appendChild(a);
                        navbarlinks.appendChild(li);
                    }
                })

            await authHeader;
        } else {
            let header = FYSCloud.Utils.fetchAndParseHtml("_header.html")
                .then(function (data) {
                    const firstElement = data[0];

                    checkLoggedIn(firstElement);

                    document.body.insertBefore(firstElement, document.body.firstChild);

                    let path = window.location.pathname;
                    let page = path.split("/").pop();
                    let links = document.querySelectorAll(".link");

                    links.forEach(function (data) {
                        if (path.includes(data.classList[1])) {
                            document.querySelector("." + data.classList[1]).classList.add("selected");
                        }
                    });
                })
            await header;
        }
    }

    let deleteButoon = document.querySelector(".deleteAccount");
    if (deleteButoon) {
        deleteButoon.addEventListener("click", function () {
            if (confirm("Weet u zeker dat u u je account wilt verwijderen?")) {
                deleteFriends();
                deleteFriendSends();
                deleteAccount();
                alert("Uw account is verwijderd. U kunt altijd terugkomen.")
            } else {

            }
        })
    }
    // if (deleteButoon) {
    //     deleteButoon.addEventListener("click",deleteFriends);
    //     deleteButoon.addEventListener("click",deleteFriendSends)
    //     deleteButoon.addEventListener("click",deleteAccount);
    // }

    let logoutBtn = document.querySelector(".logout-btn");

    if (logoutBtn) {
        logoutBtn.addEventListener("click", function (e) {
            removeUser();
        })
    }


    function removeUser() {
        FYSCloud.Session.remove("userId");
        FYSCloud.Session.remove("userName");
        FYSCloud.Session.remove("userMail");
        FYSCloud.Session.remove("admin");
        FYSCloud.URL.redirect("login.html");
    }


    let language = FYSCloud.Session.get("language");
    let initialLanguage;
    if (language) {
        initialLanguage = language;
    } else {
        initialLanguage = "nl";
    }

    let translations = {
        header: {
            register_btn: {
                nl: "Registreer", en: "Register",
            }, login_btn: {
                nl: "Inloggen", en: "Login",
            }, logout_btn: {
                nl: "Uitloggen", en: "Logout"
            }, home_link: {
                nl: "Home", en: "Home",
            }, travelers_link: {
                nl: "Reizigers", en: "Travelers",
            }, about_us_link: {
                nl: "Over ons", en: "About us",
            }, contact_link: {
                nl: "Contact", en: "Contact",
            }, admin_page: {
                nl: "Admin paneel", en: "Admin panel"
            }

        }, footer: {
            footer_text: {
                nl: "Aangedreven door corwithme", en: "Powered by corwithme"
            }
        }, homepage: {
            header: {
                nl: "Zoek nu uw ideale reis!", en: "Find your ideal trip now!"
            }, subheader: {
                nl: "Waar wilt u naartoe?", en: "Where do you want to go?"
            }, slogan: {
                nl: "Het is niet waar u heen gaat, het is wie u naast u heeft",
                en: "It's not where you go, it's who you have next to you"
            }, search_button: {
                nl: "Zoeken", en: "Search"
            }, popular_interests: {
                nl: "Populaire interesses", en: "Popular interests"
            }, recent_travelers: {
                nl: "Onlangs toegevoegde reizigers", en: "Recently added travelers"
            }, security: {
                nl: "Veiligheid", en: "Security"
            }, security_text: {
                nl: "Uw veiligheid is altijd een prioriteit", en: "Your safety is always a priority"
            }, ads: {
                nl: "Advertenties", en: "Advertisements"
            }, ads_text: {
                nl: "Geen zinloze advertenties", en: "No pointless ads"
            }, travelers: {
                nl: "Reizigers", en: "Travelers"
            }, travelers_text: {
                nl: "Meer dan 2000 reizigers", en: "More than 2000 travelers"
            }, faq: {
                nl: "Veelgestelde vragen", en: "Frequently asked questions"
            }, login_trouble: {
                nl: "Wat moet ik doen als ik niet kan inloggen?", en: "What should I do if I cannot log in?"
            }, login_trouble_text: {
                nl: "Als u niet kunt inloggen, bestaat de mogelijkheid om via het knopje vergeten in te loggen uw " +
                    "wachtwoord te wijzigen. Zo niet kunt u ons bereiken via het contactformulier, of eventueel ons bellen.",
                en: "If you cannot log in, you can use the button to forget to log in change password. If not, you can " +
                    "reach us via the contact form, or possibly us to call."
            }, change_profile: {
                nl: "Hoe pas ik mijn profiel aan?", en: "How do I adjust my profile?"
            }, change_profile_text: {
                nl: "U kunt via het knopje bewerken aanpassingen maken aan uw profielpagina. Deze vindt u rechtsboven in"
                    + "het scherm. Zo niet kunt u ons bereiken via het contactformulier, of eventueel ons bellen.",
                en: "You can make adjustments to your profile page via the edit button. You will find this in the top "
                    + "right in the screen. If not, you can reach us via the contact form, or call us."
            }, report: {
                nl: "Hoe rapporteer ik een reiziger", en: "How do I report a traveler"
            }, report_text: {
                nl: "U kunt simpelweg via de profiel van de ongepast gedrag vertonende reiziger deze rapporteren"
                    + "dank kijken wij naar de situatie. Zo niet kunt u ons bereiken via het contactformulier, "
                    + "of eventueel ons bellen.",
                en: "You can simply report the inappropriate behavior via the profile of the traveler, thanks"
                    + "we look at the situation. If not, you can reach us via the contact form, or possibly" + "to call."
            },
        }, travelers: {
            search_btn: {
                nl: "Zoeken",
                en: "Search"
            }
        }, about_us: {
            header: {
                nl: "Over ons", en: "About us"
            }, p1: {
                nl: "Wij van CorWithMe zijn hier om u een reisgenoot te laten vinden. Bij ons kunt u op een" +
                    "vertrouwlijke en een veilige manier mensen contacteren",
                en: "We at CorWithMe are here to help you find a travel companion. With us you can" +
                    "confidential and secure way of contacting people"
            }, p2: {
                nl: "U kunt op basis van uw interesses matches vinden van mensen waarmee u op reis zou kunnen gaan. U kunt de" +
                    "reiziger heel gemakkelijk contacteren.",
                en: "You can find matches of people you could travel with based on your interests. You can use the" +
                    "traveler very easy to contact."
            }, p3: {
                nl: "Onze doel is om u een zo prettig mogelijk ervaring aan te bieden via onze website. U kan dus een" +
                    "reisgenoot vinden om mee op reis te gaan. Je reist namelijk het aller liefst met " +
                    "een ander want ze zeggen namelijk: “Het is niet waar u heen gaat, het is wie u naast u heeft.",
                en: "Our goal is to offer you the most pleasant experience possible through our website. So you can have one"
                    + "Find a travel companion to go on a trip with. You prefer to travel with someone else because they"
                    + "saying, “It's not where you go, it's who you have beside you."
            }
        }, contact: {
            q1: {
                nl: "Wat moet ik doen als ik niet kan inloggen?", en: "What should I do if I cannot log in?"
            }, q1_text: {
                nl: "Als u niet kunt inloggen, bestaat de mogelijkheid om via het knopje vergeten in te loggen uw " +
                    "wachtwoord te wijzigen. Zo niet kunt u Ons bereiken via het contactformulier, of eventueel ons bellen.",
                en: "If you cannot log in, you can change your password via the forgot to log in button. If not, " +
                    "you can reach Us via the contact form, or call Us if necessary."
            }, q2: {
                nl: "Hoe kun je een reiziger berichten?", en: "How can you message a traveler?"
            }, q2_text: {
                nl: "Als u naar uw profielfoto gaat kunt u zien dat er een chatfunctie is. Deze kunt u gebruiken. " +
                    "Zo niet kunt u Ons bereiken via het contactformulier, of eventueel ons bellen.",
                en: "If you go to your profile picture you can see that there is a chat function. You can use these. " +
                    "If not, you can reach Us via the contact form, or call Us if necessary."
            }, q3: {
                nl: "Hoe pas ik mijn profiel aan?", en: "How do I adjust my profile?"
            }, q3_text: {
                nl: "U kunt via het knopje bewerken aanpassingen maken aan uw profielpagina. Deze vindt u rechtsboven " +
                    "in het scherm. Zo niet kunt u Ons bereiken via het contactformulier, of eventueel ons bellen.",
                en: "You can make adjustments to your profile page via the edit button. You will find this at the top " +
                    "right of the screen. If not, you can reach Us via the contact form, or call Us if necessary."
            }, q4: {
                nl: "Hoe verander ik mijn wachtwoord?", en: "How do I change my password?"
            }, q4_text: {
                nl: "U kunt uw wachtwoord veranderen via de registreer pagina. Komt u er niet uit? " +
                    "Dan kunt u ons bereiken via het contactformulier",
                en: "You can change your password via the register page. Can't figure it out? Then you can reach " +
                    "us via the contact form"
            }, q5: {
                nl: "Wat moet ik doen als ik geen reizigers partner kan vinden voor mij",
                en: "What should I do if I can't find a traveler partner for me"
            }, q5_text: {
                nl: "U kunt via het filterprogramma precies vinden wat voor reisgenoot u zoekt. Als u er niet uitkomt " +
                    "kunt u ons altijd bereiekn via het contactformulier of ons eventueel bellen.",
                en: "You can use the filter program to find exactly what kind of travel companion you are looking for. " +
                    "If you are unable to find a solution, you can always reach us via the contact form or call us."
            }, q6: {
                nl: "Hoe gaat het systeem om met mijn privacy?", en: "How does the system handle my privacy?"
            }, q6_text: {
                nl: "Het systeem zorgt ervoor dat uw privé ten strengste bewaakt wordt en niet wordt vrijgegeven. " +
                    "Dit kunt u ook terugvingden in de user agreement. Mocht dit niet lukken kunt u ons altijd bereiekn " + "via het contactformulier of ons eventueel bellen.",
                en: "The system ensures that your private information is strictly guarded and not disclosed. " +
                    "You can also find this in the user agreement. If this does not work, you can always reach us " + "via the contact form or call us."
            }, name: {
                nl: "Naam", en: "Name"
            }, message: {
                nl: "Bericht", en: "Message"
            }, address: {
                nl: "Adres", en: "Address"
            }, kvk: {
                nl: "KvK-nummer", en: "KvK-number"
            }, btw: {
                nl: "BTW-nummer", en: "BTW-number"
            }, send: {
                nl: "Versturen", en: "Send"
            }
        },
        register: {
            subheader: {
                nl: "Vindt uw reisgenoot met CorWithMe <br> en geniet van een vakantie vol met gezelschap.",
                en: "Find your travel companion with CorWithMe <br> and enjoy a holiday full of company."
            }, header: {
                nl: "Registreer", en: "Register"
            }, register_text: {
                nl: "Als u op registeren klikt, gaat u officeel <br> een gratis account aanmaken!",
                en: "Clicking register will now officially go <br> one create a free account!"
            }, new_account: {
                nl: "Nieuw account maken", en: "Create new account"
            }
        }, login: {
            subheader: {
                nl: "Vindt uw reisgenoot met CorWithMe en", en: "Find your travel companion with CorWithMe and"
            }, subheader_2: {
                nl: "geniet van een vakantie vol met gezelschap.", en: "enjoy a holiday full of company."
            },
            instruction: {
                nl: "Vul uw mail in en verander <br> uw wachtwoord via uw mail.",
                en: "Enter your e-mail and change <br> your password via your e-mail."
            },
            send: {
                nl: "Versturen",
                en: "send"
            },
            login: {
                nl: "Log in", en: "Login"
            }, signup: {
                nl: "Aanmelden", en: "Sign up"
            }, forgot_password: {
                nl: "Wachtwoord vergeten?", en: "Forgot password?"
            }, create_account: {
                nl: "Nog geen account? Maak hier uw gratis <br> account aan!",
                en: "No account yet? Create your free <br> account here!"
            }, create: {
                nl: "Nieuw account maken", en: "Create new account"
            }, new_account: {
                nl: "Nieuw account maken", en: "Create new account"
            }
        }, profile: {
            voornaam: {
                nl: "Voornaam", en: "First name"
            },
            achternaam: {
                nl: "Achternaam", en: "Last name"
            },
            geboortedatum: {
                nl: "Geboortedatum", en: "Birth"
            },
            bevestig: {
                nl: "Bevestig", en: "Confirm"
            },
            biografie: {
                nl: "Vul hier u biografie in. Klaar? klik dan op de check knop.",
                en: "Enter your biography here. Finished? then click on the check button."
            },
            interest1: {
                nl: "eerste interesse", en: "first interest"
            },
            interest2: {
                nl: "tweede interesse", en: "second interest"
            },
            interest3: {
                nl: "derde interesse", en: "third interest"
            },
            vrienden: {
                nl: "Vrienden", en: "Friends"
            },
            vriendenlijst: {
                nl: "Vrienden lijst", en: "Friend list"
            },
            verzoeken: {
                nl: "Vriendschap verzoeken", en: "Friend requests"
            },
            vriendschapsverzoeken: {
                nl: "Vriendschap verzoeken", en: "Friend requests"
            },
            opslaan: {
                nl: "opslaan", en: "save"
            }
        }, match: {
            interesses: {
                nl: "Interesses", en: "Interests"
            }
        }
    };

    FYSCloud.Localization.setTranslations(translations);
    FYSCloud.Localization.switchLanguage(initialLanguage);

    let country = document.querySelector(".country");
    language === "nl" ? country.setAttribute("src", "assets/img/netherlands.png") :
        country.setAttribute("src", "assets/img/english.png");

    document.querySelector("#localizationLanguageSwitch").value = initialLanguage;

    document.querySelector("#localizationLanguageSwitch").addEventListener("change", function () {
        FYSCloud.Localization.switchLanguage(this.value);
        FYSCloud.Session.set("language", this.value);
        let country = document.querySelector(".country");
        this.value === "nl" ? country.setAttribute("src", "assets/img/netherlands.png")
            : country.setAttribute("src", "assets/img/english.png");
    });

    // document.querySelector("#localizationDynamicClick").addEventListener("click", function () {
    //     let template = document.querySelector("#localizationDynamicTemplate").innerHTML;
    //
    //     let element = FYSCloud.Utils.parseHtml(template)[0];
    //
    //     document.querySelector(".localizationSubheaderTarget").appendChild(element);
    //
    //
    //     FYSCloud.Localization.translate();
    //
    // });
});

function deleteAccount() {
    alert("U heeft uw account officieel verwijdert. U kunt altijd terugkomen en opnieuw registreren.")
    let loggedinAccount = FYSCloud.Session.get("userId");
    if (loggedinAccount) {
        FYSCloud.API.queryDatabase(
            "DELETE FROM user WHERE id = ?", [loggedinAccount]
        ).then(function (deletedData) {
            FYSCloud.Session.clear("userId");
            FYSCloud.Session.clear("userName");
            FYSCloud.Session.clear("userMail");
            FYSCloud.Session.clear("admin");
            FYSCloud.URL.redirect("register.html");
            console.log(deletedData)

        }).catch(function (err) {
            console.log(err);
        })
    }
}

function deleteFriends() {
    let loggedinAccount = FYSCloud.Session.get("userId");
    FYSCloud.API.queryDatabase(
        "DELETE FROM friends WHERE user_id_me = ? OR user_id_friend = ?", [loggedinAccount, loggedinAccount]
    ).then(function (deleteFriend) {
        console.log(deleteFriend);
    }).catch(reason =>
        console.log(reason));
}

function deleteFriendSends() {
    let loggedinAccount = FYSCloud.Session.get("userId");
    FYSCloud.API.queryDatabase(
        "DELETE FROM friend_request WHERE from_request_id = ? OR to_request_id = ?", [loggedinAccount, loggedinAccount]
    ).then(function (deleteFriendSend) {
        console.log(deleteFriendSend)
    }).catch(function (err) {
        console.log(err);
    })
}

// Toon wanneer ingelogd
function checkLoggedIn(element) {
    if (FYSCloud.Session.get("loggedin")) {
        element.querySelectorAll(".js-loggedin-show").forEach(e => e.style.display = "block");
        element.querySelectorAll(".js-loggedin-hide").forEach(e => e.style.display = "none");
    } else {
        element.querySelectorAll(".js-loggedin-show").forEach(e => e.style.display = "none");
        element.querySelectorAll(".js-loggedin-hide").forEach(e => e.style.display = "block");
    }
}
