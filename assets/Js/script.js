// liste de toutes les cartes
// rajouter carte en copian le modele
let cardList;
let initCards = ()=>{
    cardList = [
    {"name":"canard de neige","rarity":"common","link":"canard-de-neige.png","family":"noel","nbr":0},
    {"name":"canard cadeau","rarity":"common","link":"canard-cadeau.png","family":"noel","nbr":0},
    {"name":"canard fantôme","rarity":"common","link":"canard-fantome.png","family":"halloween","nbr":0},
    {"name":"canard diabolique","rarity":"legendary","link":"canard-diabolique.png","family":"halloween","nbr":0},
    {"name":"canarcerf","rarity":"epic","link":"canarcerf.png","family":"noel","nbr":0},
    {"name":"pr duck-kensttein","rarity":"rare","link":"pr-duck-kenstein.png","family":"halloween","nbr":0},
    {"name":"le père canard","rarity":"legendary","link":"le-pere-canard.png","family":"noel","nbr":0},
];}
initCards()

let resetCards = ()=>{
    initCards()
    cardList.forEach(x=>{x.nbr=0
        window.localStorage.setItem("collection",JSON.stringify(cardList))
        console.log("cards reset")
    })
}

let lockedCard = "assets/img/card-bloque.png"

// variables des raretée et met les cartes dedans

let commonCards = new Array;
let rareCards = new Array;
let epicCards = new Array;
let legendaryCards = new Array;
cardList.forEach(element => {
    if(element.rarity==="common"){commonCards.push(element)}
    else if(element.rarity==="rare"){rareCards.push(element)}
    else if(element.rarity==="epic"){epicCards.push(element)}
    else if(element.rarity==="legendary"){legendaryCards.push(element)}
});

let halloween = new Array;
let noel = new Array;
let paques = new Array;
let voyageur = new Array;
let vacances = new Array;
let classique = new Array;
cardList.forEach(element => {
    if(element.family==="halloween"){halloween.push(element)}
    else if(element.family==="noel"){noel.push(element)}
    else if(element.family==="paques"){paques.push(element)}
    else if(element.family==="voyageur"){voyageur.push(element)}
    else if(element.family==="classique"){classique.push(element)}
    else if(element.family==="vacances"){vacances.push(element)}
});



/**
*ouvre un booster et renvoie 5 cartes aléatoire
* @param {*}
*/
let boosterOpen = ()=>{
    let pack = [];
    for(let i = 0; i < 5; i++){
        let pull = Math.random(0,1)*100
        if(pull>95){getLegendary(pack)}
        else if(pull>85){getEpic(pack)}
        else if(pull>55){getRare(pack)}
        else{getCommon(pack)}
    }
    pack = sort(pack)
    addToCollection(pack)
    window.localStorage.setItem("collection",JSON.stringify(cardList))
    return pack
}


if(window.localStorage.getItem("collection")){cardList =JSON.parse(window.localStorage.getItem("collection"))}


/**
*ajoute le pack a la collection
* @param {*}
*/
let addToCollection = (newcards)=>{
    newcards.forEach(x=>{
        cardList.find(y=>y.name===x.name).nbr++
    })
}

/**
 * sort le pack de moins rare a plus rare
 * @param {*}
 */
let sort = (sorting)=>{
    let xxx = new Array;
    sorting.forEach(x=>{if( x.rarity==="common"){xxx.push(x)}})
    sorting.forEach(x=>{if( x.rarity==="rare"){xxx.push(x)}})
    sorting.forEach(x=>{if( x.rarity==="epic"){xxx.push(x)}})
    sorting.forEach(x=>{if( x.rarity==="legendary"){xxx.push(x)}})
    return xxx
}

/**
*carte commune mise dans pack
* @param {*}
*/
let getCommon = (packed)=>{
    return packed.push(commonCards[Math.floor(Math.random()*commonCards.length)])
}

/**
*carte rare mise dans pack
* @param {*}
*/
let getRare = (packed)=>{
    return packed.push(rareCards[Math.floor(Math.random()*rareCards.length)])
}

/**
*carte epic mise dans pack
* @param {*}
*/
let getEpic = (packed)=>{
    return packed.push(epicCards[Math.floor(Math.random()*epicCards.length)])
}

/**
*carte legendaire mise dans pack
* @param {*}
*/
let getLegendary = (packed)=>{
    return packed.push(legendaryCards[Math.floor(Math.random()*legendaryCards.length)])
}


const boutonBurger = document.querySelector("#bouton-burger");
const menuPrincipal = document.querySelector("#menu-principal");

boutonBurger.addEventListener("click", () => {
    const ouvert = menuPrincipal.classList.toggle("ouvert");
    boutonBurger.setAttribute("aria-expanded", ouvert);
    boutonBurger.setAttribute("aria-label", ouvert ? "Fermer le menu" : "Ouvrir le menu");
});


// test de chrono
let packNumber = 0;
let time ;
let interval = 10;

if(window.localStorage.getItem("time")){
    time = window.localStorage.getItem("time");
}else{
    time = Date.now();
}
if(window.localStorage.getItem("boosters")){
    packNumber = window.localStorage.getItem("boosters");
}else{
    packNumber = 0;
}


let newTime = new Date();

let changetime = ()=>{
    window.localStorage.setItem("time",time)
    window.localStorage.setItem("boosters",packNumber)
    newTime = Date.now();
    let temp = parseInt((newTime-time)/1000);
    if(temp>=interval){
        if(packNumber<5){
        time=parseInt(time)+interval*1000
        packNumber=parseInt(packNumber)+1
        }else{
            time=parseInt(time)+interval*1000
        }
    }
    setTimeout(()=>changetime(),1000)
}
changetime()

let resetTime = ()=>{
    time = Date.now();
    window.localStorage.setItem("time",time)
    packNumber = 0;
    window.localStorage.setItem("boosters",packNumber)
}