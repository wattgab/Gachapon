const openPack = document.querySelector(".bouton-ouvrir");
const nbrBooster = document.querySelector(".nb-booster-dispo");
const boosterImg = document.querySelector(".img-booster");
    
let startOpening= ()=> {
    if(packNumber>0){
    window.location.href="booster.html"
    }else{
        alert(`pas de booster disponible`)
    }
}

openPack.addEventListener("click",()=>startOpening())
boosterImg.addEventListener("click",()=>startOpening())



let actualiseBoosterNbr = ()=>{
    nbrBooster.textContent=packNumber;
    setTimeout(actualiseBoosterNbr,1000)
}
actualiseBoosterNbr()