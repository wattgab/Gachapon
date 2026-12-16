const shownCard = document.querySelector(".affichage-img-booster");
const btnNext = document.querySelector("#bouton-suivant");
const btnLast = document.querySelector("#bouton-precedent");



let changeCard = (pack,nbr,st)=>{
    shownCard.style.transition="0.5s";
    shownCard.style.transform=`translatey(${-st*300}px)`;
    setTimeout(()=>{
        displayCard(pack,nbr)
        shownCard.style.transition="0s";
        shownCard.style.transform="translatey(0px)"
    },1)
}

let displayCard = (pack,nbr)=>{
    document.querySelector(".num-carte").textContent=nbr+1
    shownCard.src = `assets/img/${pack[nbr].link}`;
}

if(packNumber>0){
    packNumber = parseInt(packNumber)-1;
    window.localStorage.setItem("boosters",packNumber)
    let pack = boosterOpen();
    let nbrCard = 0;
    btnLast.addEventListener("click",()=>{if(nbrCard>0){nbrCard--,changeCard(pack,nbrCard,-1)}})
    btnNext.addEventListener("click",()=>{if(nbrCard<4){nbrCard++,changeCard(pack,nbrCard,1)}})
    displayCard(pack,nbrCard)
}else{
     console.log("erreur")
}


