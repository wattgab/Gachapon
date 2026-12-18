const shownCard = document.querySelector(".affichage-img-booster");
const btnNext = document.querySelector("#bouton-suivant");
const btnLast = document.querySelector("#bouton-precedent");
const cardNoise = new Audio("assets/sounds/son-tourner-carte.mp3")

// fonction jouant l'animation de retournement de carte

let changeCard = (pack,nbr)=>{
    cardNoise.play();
    shownCard.src = "assets/img/dos-de-carte.png"
    setTimeout(()=>{
    shownCard.style.transition="0.3s";
    shownCard.style.transform=`rotate3d(0,1,0,90deg)`;
    setTimeout(()=>{
        displayCard(pack,nbr)
        shownCard.style.transition="0.3s";
        shownCard.style.transform=`rotate3d(0,1,0,0deg)`
    },300)},150)
}

// affiche la carte numérote dans le pack

let displayCard = (pack,nbr)=>{
    document.querySelector(".num-carte").textContent=nbr+1
    shownCard.src = `assets/img/${pack[nbr].link}`;
}

// fetch les variables pertinantes a l'ouverture

money = parseInt(window.localStorage.getItem("money"))
packNumber = parseInt(window.localStorage.getItem("boosters"))

// vérifie qu'un pack peut etre ouvert et le fais

if((packNumber>0&&(window.localStorage.getItem("openType")==="timer"))||(money>=1000&&(window.localStorage.getItem("openType")==="buy"))){
    // pack gratuit :
    if(window.localStorage.getItem("openType")==="timer"){
    packNumber = parseInt(packNumber)-1;
    window.localStorage.setItem("boosters",packNumber)
    // pack payant :
    }else if(window.localStorage.getItem("openType")==="buy"){
    money = parseInt(money)-1000;
    window.localStorage.setItem("money",money)
    }
    // ouvre le pack
    let pack = boosterOpen();
    let nbrCard = 0;
    btnLast.addEventListener("click",()=>{if(nbrCard>0){nbrCard--,changeCard(pack,nbrCard)}})
    btnNext.addEventListener("click",()=>{if(nbrCard<4){nbrCard++,changeCard(pack,nbrCard)}})
    changeCard(pack,nbrCard)
// pack pas ouvert
}else{
     console.log("erreur")
     shownCard.src=lockedCard
}


