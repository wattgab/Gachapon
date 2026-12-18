let lescartes = document.querySelector(".Bibliotheque-card");

// fonction qui affiche les cartes

let showCards = ()=>{
    // compte le noubre de carte débloquées
    let trying = ()=>{ let tempNmr = 0 ;cardList.forEach(x=>{if(x.nbr>0){tempNmr++}});;return tempNmr}
    document.querySelector(".nb-cartes-debloquee").textContent= trying()
    // affiche chaque cartes et leur nombres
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
        // pour les cartes non débloquées
        temp.alt="locked"
    }
    // les met dans leur collections respectives
    parent.appendChild(temp)
    lescartes.querySelector(`.${x.family}`).appendChild(parent)
})}

// peut utile je l'admet

document.addEventListener("DOMContentLoaded",()=>showCards())