let lescartes = document.querySelector(".Bibliotheque-card");

let showCards = ()=>{
collection.forEach(x=>{
    let temp = document.createElement("img");
    temp.src=`assets/img/${x.link}`
    temp.alt=x.name
    lescartes.querySelector(`.${x.family}`).appendChild(temp)
    console.log(x.link)
})}

document.addEventListener("DOMContentLoaded",()=>showCards())