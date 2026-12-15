const shownCard = document.querySelector(".affichage-img-booster");
const btnNext = document.querySelector("#bouton-suivant");
const btnLast = document.querySelector("#bouton-precedent");




let displayCard = (pack,nbr)=>{
    document.querySelector(".num-carte").textContent=nbr+1
    shownCard.src = `assets/img/${pack[nbr].link}`
}

if(canOpenBooster){
    let pack = boosterOpen();
    let nbrCard = 0;
    btnLast.addEventListener("click",()=>{if(nbrCard>0){nbrCard--,displayCard(pack,nbrCard)}})
    btnNext.addEventListener("click",()=>{if(nbrCard<4){nbrCard++,displayCard(pack,nbrCard)}})
    displayCard(pack,nbrCard)
}else{
     console.log("erreur")
}


