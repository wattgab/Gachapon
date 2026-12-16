const openPack = document.querySelector(".bouton-ouvrir");
const nbrBooster = document.querySelector(".nb-booster-dispo");

openPack.addEventListener("click",()=>{
    if(packNumber>0){
    window.location.href="booster.html"
    }else{
        alert(`pas de booster disponible`)
    }
})

let actualiseBoosterNbr = ()=>{
    nbrBooster.textContent=packNumber;
    setTimeout(actualiseBoosterNbr,1000)
}
actualiseBoosterNbr()