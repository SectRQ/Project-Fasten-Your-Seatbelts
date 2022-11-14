

/*

function showicon(){

    const username=document.querySelector(".username").value;
const img =document.querySelector(".imgx")

    if(username.length<=0) document.body.classList.remove(".active");
else document.body.classList.add("active");

img.addEventListener("click",() => {
document.querySelector("click",() =>{
document.querySelector(".username").value ="";
document.body.classList.remove("active");

})


})}

*/

/*

const search = ()=>{
const searchbox=document.getElementById("search-item").value.toUpperCase();
const storeitems=document.getElementById("gridcontainer")
const product=document.querySelectorAll("card")
const pname=storeitems.getElementsByTagName("h4")


for (var i=0; i<pname.length; i++){
    let match=product[i].getElementsByTagName('h2')[0];

if(match){
    let textvalue= match.textContent || match.innerHTML

if(textvalue.toUpperCase().indexOf(searchbox) > -1){
    product[i].style.display="";
}else {
    product[i].style.display="none";
}

}

}

}


*/

/*


document.getElementById("activity1").innerHTML =
    Math.floor(Math.random() * 101);
*/



/*Unchecked*/
document.getElementById("unchecked-checkbox1").checked = false;
document.getElementById("unchecked-checkbox2").checked = false;
document.getElementById("unchecked-checkbox3").checked = false;
document.getElementById("unchecked-checkbox4").checked = false;
document.getElementById("unchecked-checkbox5").checked = false;



addEventListener('DOMContentLoaded', (event) => {
    console.log('The DOM is fully loaded.');
});

addEventListener('load', (event) => {
    console.log('The page is fully loaded.');
});

addEventListener('beforeunload', (event) => {
    // show the confirmation dialog
    event.preventDefault();
    // Google Chrome requires returnValue to be set.
    event.returnValue = '';
});

addEventListener('unload', (event) => {
    // send analytic data
});

