const openPack = document.querySelector(".bouton-ouvrir");
const nbrBooster = document.querySelector(".nb-booster-dispo");
const boosterImg = document.querySelector(".img-booster");
const waitingMin  = document.querySelector("#minute")
const waitingSec = document.querySelector("#seconde")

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
    let tempo = interval-parseInt((Date.now()-parseInt(window.localStorage.getItem("time")))/1000)
    nbrBooster.textContent=packNumber;
    if(packNumber<5){if(tempo>599){
        waitingMin.textContent=parseInt(tempo/60)
        if((tempo%60)<10){
            waitingSec.textContent="0"+parseInt(tempo%60)
        }else{
            waitingSec.textContent=parseInt(tempo%60)}
    }else if(tempo>59){
        waitingMin.textContent="0"+parseInt(tempo/60)
        if((tempo%60)<10){
            waitingSec.textContent="0"+parseInt(tempo%60)
        }else{
            waitingSec.textContent=parseInt(tempo%60)}
    }else if(tempo>9){
        waitingMin.textContent="00"
        waitingSec.textContent=tempo
    }else{
        waitingSec.textContent="0"+tempo
        waitingMin.textContent="00"
    }}else{
        waitingSec.textContent="00"
        waitingMin.textContent="00"
    }
    setTimeout(actualiseBoosterNbr,1000)
}
actualiseBoosterNbr()

