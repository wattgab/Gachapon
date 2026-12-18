/**
 * sort les cartes de moins rare a plus rare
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

// liste de toutes les cartes avec leurs infos
let cardList;
let initCards = ()=>{
    cardList = [
    {"name":"canard de neige","rarity":"common","link":"canard-de-neige.png","family":"noel","nbr":0},
    {"name":"le couwinsh","rarity":"common","link":"le-couwinsh.png","family":"noel","nbr":0},
    {"name":"canard cadeau","rarity":"common","link":"canard-cadeau.png","family":"noel","nbr":0},
    {"name":"canard fantôme","rarity":"common","link":"canard-fantome.png","family":"halloween","nbr":0},
    {"name":"canard diabolique","rarity":"legendary","link":"canard-diabolique.png","family":"halloween","nbr":0},
    {"name":"canarcerf","rarity":"epic","link":"canarcerf.png","family":"noel","nbr":0},
    {"name":"canard lutin","rarity":"rare","link":"canard-lutin.png","family":"noel","nbr":0},
    {"name":"pr duck-kensttein","rarity":"rare","link":"pr-duck-kenstein.png","family":"halloween","nbr":0},
    {"name":"le père canard","rarity":"legendary","link":"le-pere-canard.png","family":"noel","nbr":0},
    {"name":"canard couacnaper","rarity":"epic","link":"canard-coucnaper.png","family":"halloween","nbr":0},
    {"name":"canard pq","rarity":"common","link":"canard-pq.png","family":"halloween","nbr":0},
    {"name":"canard vampire","rarity":"common","link":"canard-vampire.png","family":"halloween","nbr":0},
    {"name":"toutancouacmon","rarity":"common","link":"toutancouacmon.png","family":"voyageur","nbr":0},
    {"name":"london couac","rarity":"common","link":"london-couac.png","family":"voyageur","nbr":0},
    {"name":"couac di mozarella","rarity":"common","link":"couac-di-mozarella.png","family":"voyageur","nbr":0},
    {"name":"canarda","rarity":"rare","link":"canarda.png","family":"voyageur","nbr":0},
    {"name":"new-couac-city","rarity":"epic","link":"new-couac-city.png","family":"voyageur","nbr":0},
    {"name":"couacstave","rarity":"legendary","link":"couacstave.png","family":"voyageur","nbr":0},
    {"name":"joker de canard","rarity":"legendary","link":"joker-de-canard.png","family":"classique","nbr":0},
    {"name":"roi de canard","rarity":"epic","link":"roi-de-canard.png","family":"classique","nbr":0},
    {"name":"dame de canard","rarity":"rare","link":"dame-de-canard.png","family":"classique","nbr":0},
    {"name":"valet de canard","rarity":"common","link":"valet-de-canard.png","family":"classique","nbr":0},
    {"name":"deux de canard","rarity":"common","link":"deux-de-canard.png","family":"classique","nbr":0},
    {"name":"l'as de canard","rarity":"common","link":"l'as-de-canard.png","family":"classique","nbr":0},
    {"name":"canardo en randonnée","rarity":"common","link":"canardo-en-randonnee.png","family":"vacances","nbr":0},
    {"name":"canardo fait du ski","rarity":"common","link":"canardo-fait-du-ski.png","family":"vacances","nbr":0},
    {"name":"canardo à la piscine","rarity":"common","link":"carnado-a-la-piscine.png","family":"vacances","nbr":0},
    {"name":"canardo en plongée","rarity":"rare","link":"canardo_en_plongee.png","family":"vacances","nbr":0},
    {"name":"canardo à la plage","rarity":"epic","link":"canardo-a-la-plage.png","family":"vacances","nbr":0},
    {"name":"canardo, peint","rarity":"legendary","link":"canardo-peint.png","family":"vacances","nbr":0},
    {"name":"canard en chocolat","rarity":"common","link":"canard-en-chocolat.png","family":"paques","nbr":0},
    {"name":"oeuf de couac","rarity":"common","link":"oeuf-de-couac.png","family":"paques","nbr":0},
    {"name":"couache-de-pâques","rarity":"common","link":"couache-de-paques.png","family":"paques","nbr":0},
    {"name":"le peintre de pâques","rarity":"rare","link":"le-peintre-de-paques.png","family":"paques","nbr":0},
    {"name":"canardo fête pâques","rarity":"epic","link":"canardo-fete-paques.png","family":"paques","nbr":0},
    {"name":"couac de pâques","rarity":"legendary","link":"couac-de-paques.png","family":"paques","nbr":0},
];}
initCards()

// reset en cas de probleme

let resetCards = ()=>{
    initCards()
    cardList = sort(cardList)
    cardList.forEach(x=>{x.nbr=0
        window.localStorage.setItem("collection",JSON.stringify(cardList))
        console.log("cards reset")
    })
}

// permet d'ajouter des nouvelles cartes sur une sauvegarde

if(window.localStorage.getItem("collection")){
    let compare =JSON.parse(window.localStorage.getItem("collection"))
    if( compare.length===cardList.length){cardList=compare}
    else{
        for(let i=compare.length;i<cardList.length;i++){
            compare.push(cardList[i])
        }
        cardList = sort(compare)
    }
}

// lien pour la collection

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

// variables de famille et met les cartes dedans

let halloween = new Array;
let noel = new Array;
let paques = new Array;
let voyageur = new Array;
let vacances = new Array;
let classique = new Array;
cardList = sort(cardList)
cardList.forEach(element => {
    if(element.family==="halloween"){halloween.push(element)}
    else if(element.family==="noel"){noel.push(element)}
    else if(element.family==="paques"){paques.push(element)}
    else if(element.family==="voyageur"){voyageur.push(element)}
    else if(element.family==="classique"){classique.push(element)}
    else if(element.family==="vacances"){vacances.push(element)}
});

// permet de déterminer l'ouverture d'un booster payant ou gratuit

let openingType = null;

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





/**
*ajoute le pack a la collection
* @param {*}
*/
let addToCollection = (newcards)=>{
    newcards.forEach(x=>{
        cardList.find(y=>y.name===x.name).nbr++
    })
}

// établie l'argent

let money ;
if(window.localStorage.getItem("money")){money=window.localStorage.getItem("money")}
else{money = 0}
const moneyOnScreen = document.querySelector(".nombre-jetons");
moneyOnScreen.textContent=money

/**
*carte commune mise dans pack
* @param {*}
*/
let getCommon = (packed)=>{
    let object = commonCards[Math.floor(Math.random()*commonCards.length)]
    if(cardList.find(x=>x.name==object.name).nbr>0){money=parseInt(money)+10}
    window.localStorage.setItem("money",money)
    moneyOnScreen.textContent=money
    return packed.push(object)
}

/**
*carte rare mise dans pack
* @param {*}
*/
let getRare = (packed)=>{
    let object = rareCards[Math.floor(Math.random()*rareCards.length)]
    if(cardList.find(x=>x.name==object.name).nbr>0){money=parseInt(money)+20}
    window.localStorage.setItem("money",money)
    moneyOnScreen.textContent=money
    return packed.push(object)
}

/**
*carte epic mise dans pack
* @param {*}
*/
let getEpic = (packed)=>{
    let object = epicCards[Math.floor(Math.random()*epicCards.length)]
    if(cardList.find(x=>x.name==object.name).nbr>0){money=parseInt(money)+40}
    window.localStorage.setItem("money",money)
    moneyOnScreen.textContent=money
    return packed.push(object)
}

/**
*carte legendaire mise dans pack
* @param {*}
*/
let getLegendary = (packed)=>{
    let object = legendaryCards[Math.floor(Math.random()*legendaryCards.length)]
    if(cardList.find(x=>x.name==object.name).nbr>0){money=parseInt(money)+100}
    window.localStorage.setItem("money",money)
    moneyOnScreen.textContent=money
    return packed.push(object)
}

// menu burger

const boutonBurger = document.querySelector("#bouton-burger");
const menuPrincipal = document.querySelector("#menu-principal");

boutonBurger.addEventListener("click", () => {
    const ouvert = menuPrincipal.classList.toggle("ouvert");
    boutonBurger.setAttribute("aria-expanded", ouvert);
    boutonBurger.setAttribute("aria-label", ouvert ? "Fermer le menu" : "Ouvrir le menu");
});


// gére les pack chronometré

let packNumber = 0;
let time ;
let interval = 900;

if(window.localStorage.getItem("time")){
    time = window.localStorage.getItem("time");
}else{
    time = Date.now();
}
if(window.localStorage.getItem("boosters")){
    packNumber = window.localStorage.getItem("boosters");
}else{
    packNumber = 5;
}


let newTime = new Date();

let changetime = ()=>{
    window.localStorage.setItem("time",time)
    newTime = Date.now();
    let temp = parseInt((newTime-time)/1000);
    if(temp>=interval){
        if(packNumber<5){
        time=parseInt(time)+interval*1000
        window.localStorage.setItem("time",time)
        packNumber=parseInt(packNumber)+1
        window.localStorage.setItem("boosters",packNumber)
        }else{
            time=Date.now()   
            window.localStorage.setItem("time",time)
        }
    }else if(parseInt(packNumber)===5){
            time=Date.now()   
            window.localStorage.setItem("time",time)
        }
    setTimeout(()=>changetime(),1000)
}
changetime()

// reset le chrono

let resetTime = ()=>{
    time = Date.now();
    window.localStorage.setItem("time",time)
    packNumber = 5;
    window.localStorage.setItem("boosters",packNumber)
}


// stop a la triche !!!

let okJeTricheMdr = (x)=>{for(let i =0;i<x;i++){boosterOpen()}};
document.addEventListener("DOMContentLoaded",()=>packNumber=window.localStorage.getItem("boosters"))