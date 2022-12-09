const code = FYSCloud.URL.queryString("code");
let userId = 0;

FYSCloud.API.queryDatabase(
    "SELECT * FROM fys_is106_4_mockup.verification WHERE code = ?", [code]
).then(function(data) {
    // console.log(data[0]);

    FYSCloud.API.queryDatabase( // Inner join Query MySQL
        "SELECT u.id, u.email, u.birth, v.verified, v.code FROM fys_is106_4_mockup.verification v INNER JOIN " +
        "fys_is106_4_mockup.user u ON v.user_id = ?", [data[0].user_id]
    ).then(function(data) {
        console.log(data[0]);
        userId = data[0].id;
    }).catch(function(reason) {
        console.log(reason);
    });
}).catch(function(reason) {
    console.log(reason);
});

document.querySelector("#verify").addEventListener('click', (e) => {
    e.preventDefault();

    FYSCloud.API.queryDatabase(
        "UPDATE fys_is106_4_mockup.verification SET verified=1 WHERE code=?",
        [code]
    ).then(function(data) {
        console.log(data);
    }).catch(function(reason) {
        console.log(reason);
    });
})