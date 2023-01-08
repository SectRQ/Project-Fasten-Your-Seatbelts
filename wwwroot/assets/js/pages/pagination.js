/*document.addEventListener("DOMContentLoaded", function () {


    let userId = FYSCloud.Session.get("userId");

    let btnNext = document.querySelector('.next');
    btnNext.addEventListener('click', function () {
        FYSCloud.API.queryDatabase(
            "SELECT * FROM user WHERE admin=0 AND privacy=2 ORDER BY id DESC LIMIT 3 OFFSET 1;"
        ).then(function (data) {
            data.forEach(element => {
                createTraveler(element);
            });
        }).catch(function (reason) {
            console.log(reason);
        });
    })


    function createTraveler(data) {

        FYSCloud.Utils.fetchAndParseHtml("assets/templates/cardTemplate.html")
            .then(function (xhtml) {


                const template = xhtml[0];

                template.querySelector("#img").src = data["profile_picture"];
                template.querySelector(".name").innerHTML = data["name"] + " " + data["last_name"];
                template.querySelector(".locatie").innerHTML = data["state"];
                template.querySelector(".Introduction").innerHTML = "Interesses: " + data["interest_one"] + ", "
                    + data["interest_two"] + ", " + data["interest_three"]


                const date = new Date(data["birth"]);
                const today = new Date();
                const yearOld = today.getFullYear() - date.getFullYear();
                template.querySelector('#leeftijd').innerHTML = `${yearOld} jaar oud`;


                document.querySelector(".grid-container").appendChild(template);

                let btnProfile = template.querySelector('.btn-profile');


                const btnFriend = template.querySelector("#btn-profile-vriend")
                btnFriend.addEventListener("click", function () {
                    notifySuccess();
                    FYSCloud.API.queryDatabase("INSERT INTO friend_request (from_request_id, to_request_id, accepted) VALUES (?,?,?)", [userId, data.id, 0])
                        .then(function (data1) {
                        }).catch(function (reason1) {
                    })
                });
                let queryString = FYSCloud.URL.queryString();

                /!*   if(queryString == userId){
                       data.style.display="none";
                       id: data.id
                   }*!/
                if (userId === userId.id) {
                    template.style.display = "none";
                }

                if (userId) {
                    btnProfile.addEventListener("click", function () {

                        FYSCloud.URL.redirect("profiel_match.html", {
                            id: data.id
                        });
                    });
                }

                if (!userId) {
                    btnFriend.style.display = "none"
                }
                if (!userId) {
                    btnProfile.addEventListener("click", function () {
                        alert("u bent niet ingelogd")
                    })
                }

                if (userId === data.id) {
                    template.style.display = "none"
                }
            }).catch((err) => {
            console.error(err);
        })
    }


    if (!userId) {
        let btnCheckbox = document.querySelector('.btn-submit');
        btnCheckbox.addEventListener('click', function () {
            alert("U bent nog niet aangemeld/ingelogd")
        })
    }

    if (!userId) {
        let btnSearchNames = document.querySelector('.btn-search');
        btnSearchNames.addEventListener('click', function () {
            alert("U bent nog niet aangemeld/ingelogd")
        })
    }
})*/
/* const pages = [
     {url: '/page1', current: true},
     {url: '/page1'},
     {url: '/page2'},
     {url: '/page3'},
     {url: '/page4'},
     {url: '/page5'},
 ]
*/

// travelers.html?page=1

/*  let queryString = FYSCloud.URL.queryString();

  FYSCloud.URL.redirect("travelers.html ? page=?", {

      id: queryString.id
  });
*//*
    const paginate = (pages, selector) => {
        const currentPageIndex = pages.findIndex(page => page.current)
        const html = `
        <ul class="pagination-list">
            <li class="previous">
                ${pages[0].current ? `
                    <span>‹</span>
                ` : `
                    <a href="${pages[currentPageIndex - 1].url}">‹</a>
                `}
            </li>
            ${pages.map((item, index) => `
                <li${item.current ? ' class="current"' : ''}>
                    ${item.current ? `
                        <span>${index + 1}</span>
                    ` : `
                        <a href="${item.url}">${index + 1}</a>
                    `}
                </li> 
            `).join('')}
            <li class="next">
                ${pages[pages.length - 1].current ? `
                    <span>›</span>
                ` : `
                    <a href="${pages[currentPageIndex + 1].url}">›</a>
                `}
            </li>
        </ul>
    `

        document.querySelector(selector).innerHTML = html
    }

    const paginateWithOptions = (pages, selector, options) => {
        const {
            showPreviousAndNext
        } = options

        const currentPageIndex = pages.findIndex(page => page.current)
        const html = `
        <ul class="pagination-list">
            ${showPreviousAndNext ? `
                <li class="previous">
                    ${pages[0].current ? `
                        <span>‹</span>
                    ` : `
                        <a href="${pages[currentPageIndex - 1].url}">‹</a>
                    `}
                </li>
            ` : ''}
            ${pages.map((item, index) => `
                <li${item.current ? ' class="current"' : ''}>
                    ${item.current ? `
                        <span>${index + 1}</span>
                    ` : `
                        <a href="${item.url}">${index + 1}</a>
                    `}
                </li> 
            `).join('')}
            ${showPreviousAndNext ? `
                <li class="next">
                    ${pages[pages.length - 1].current ? `
                        <span>›</span>
                    ` : `
                        <a href="${pages[currentPageIndex + 1].url}">›</a>
                    `}
                </li>
            ` : ''}
        </ul>
    `

        document.querySelector(selector).innerHTML = html
    }


    paginate(pages, '.pagination')
// paginateWithOptions(pages, '.pagination', {
//     showPreviousAndNext: false
// })
})
*/


/*
document.addEventListener("DOMContentLoaded", function () {
      const paginationNumbers = document.getElementById("pagination-numbers");
      const paginatedList = document.getElementById("paginated-list");

      FYSCloud.API.queryDatabase(
          "SELECT * FROM user"
      ).then(function (users) {
          users.forEach(user => {
              pagination(user, paginatedList);
          });
      }).catch(function (reason) {
          console.log(reason);
      });

      setTimeout(function(){
          const listItems = paginatedList.getElementsByClassName("kaa");
          console.log(listItems);
          const nextButton = document.getElementById("next-button");
          const prevButton = document.getElementById("prev-button");

          const paginationLimit = 6;
          const pageCount = Math.ceil(listItems.length / paginationLimit);
          let currentPage = 1;

          const disableButton = (button) => {
              button.classList.add("disabled");
              button.setAttribute("disabled", true);
          };

          const enableButton = (button) => {
              button.classList.remove("disabled");
              button.removeAttribute("disabled");
          };

          const handlePageButtonsStatus = () => {
              if (currentPage === 1) {
                  disableButton(prevButton);
              } else {
                  enableButton(prevButton);
              }

              if (pageCount === currentPage) {
                  disableButton(nextButton);
              } else {
                  enableButton(nextButton);
              }
          };

          const handleActivePageNumber = () => {
              document.querySelectorAll(".pagination-number").forEach((button) => {
                  button.classList.remove("active");
                  const pageIndex = Number(button.getAttribute("page-index"));
                  if (pageIndex == currentPage) {
                      button.classList.add("active");
                  }
              });
          };

          const appendPageNumber = (index) => {
              const pageNumber = document.createElement("button");
              pageNumber.className = "pagination-number";
              pageNumber.innerHTML = index;
              pageNumber.setAttribute("page-index", index);
              pageNumber.setAttribute("aria-label", "Page " + index);

              paginationNumbers.appendChild(pageNumber);
          };

          const getPaginationNumbers = () => {
              for (let i = 1; i <= pageCount; i++) {
                  appendPageNumber(i);
              }
          };

          const setCurrentPage = (pageNum) => {
              currentPage = pageNum;

              console.log("BeforeFunctions")

              handleActivePageNumber();
              handlePageButtonsStatus();

              console.log("AfterFunctions")

              const prevRange = (pageNum - 1) * paginationLimit;
              const currRange = pageNum * paginationLimit;

              console.log("BefereFunctions")

              console.log(listItems);

              listItems.forEach((item, index) => {
                  console.log("InForEach")
                  item.classList.add("hidden");
                  if (index >= prevRange && index < currRange) {
                      console.log("InIfStatement")
                      item.classList.remove("hidden");
                  }
              });
          };

          window.addEventListener("load", () => {
              getPaginationNumbers();
              setCurrentPage(1);

              prevButton.addEventListener("click", () => {
                  setCurrentPage(currentPage - 1);
              });

              nextButton.addEventListener("click", () => {
                  setCurrentPage(currentPage + 1);
              });

              document.querySelectorAll(".pagination-number").forEach((button) => {
                  const pageIndex = Number(button.getAttribute("page-index"));

                  if (pageIndex) {
                      button.addEventListener("click", () => {
                          setCurrentPage(pageIndex);
                      });
                  }
              });
          });
  });

  function pagination(user, list) {
      FYSCloud.Utils.fetchAndParseHtml("assets/templates/cardTemplate.html")
          .then(function (xhtml) {
              list.appendChild(xhtml[0]);
          })
  }});

*/
