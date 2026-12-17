let lescartes = document.querySelector(".Bibliotheque-card");

let showCards = ()=>{
    let trying = ()=>{ let tempNmr = 0 ;cardList.forEach(x=>{if(x.nbr>0){tempNmr++}});;return tempNmr}
    document.querySelector(".nb-cartes-debloquee").textContent= trying()
    cardList.forEach(x=>{
    let parent = document.createElement("div");
    let temp = document.createElement("img");
    if(x.nbr){
    temp.src=`assets/img/${x.link}`
    temp.alt=x.name
    let cardCount = document.createElement("span");
    parent.appendChild(cardCount)
    cardCount.textContent = x.nbr
    cardCount.style.position = "absolute"
    cardCount.style.right = "1em"
    cardCount.style.bottom = "1em"
    cardCount.style.color = "black"
    }else{temp.src=lockedCard
        temp.alt="locked"
    }
    parent.appendChild(temp)
    lescartes.querySelector(`.${x.family}`).appendChild(parent)
})}

document.addEventListener("DOMContentLoaded",()=>showCards())