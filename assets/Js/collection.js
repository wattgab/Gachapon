let lescartes = document.querySelector(".Bibliotheque-card");

let showCards = ()=>{
    let trying = ()=>{ let tempNmr = 0 ;cardList.forEach(x=>{if(x.nbr>0){tempNmr++}});;return tempNmr}
    document.querySelector(".nb-cartes-debloquee").textContent= trying()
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