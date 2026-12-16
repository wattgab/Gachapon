let lescartes = document.querySelector(".Bibliotheque-card");

let showCards = ()=>{
cardList.forEach(x=>{
    let temp = document.createElement("img");
    if(x.nbr){
    temp.src=`assets/img/${x.link}`
    temp.alt=x.name}
    else{temp.src=lockedCard
        temp.alt="locked"
    }
    lescartes.querySelector(`.${x.family}`).appendChild(temp)
})}

document.addEventListener("DOMContentLoaded",()=>showCards())