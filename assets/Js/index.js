const openPack = document.querySelector(".bouton-ouvrir");

openPack.addEventListener("click",()=>{
    if(canOpenBooster){
    window.location.href="booster.html"
    }else{
        alert(`pas de booster disponible`)
    }
})