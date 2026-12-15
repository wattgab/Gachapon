let lescartes = document.querySelector(".les-cartes");

let showCards = ()=>{
collection.forEach(x=>{
    let temp = document.createElement("img");
    temp.src=`assets/img/${x.link}`
    temp.alt=x.name
    lescartes.appendChild(temp)
    console.log(x.link)
})}

document.addEventListener("DOMContentLoaded",()=>showCards())