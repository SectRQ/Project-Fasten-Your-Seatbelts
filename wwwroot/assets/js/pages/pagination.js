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

