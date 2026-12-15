// liste de toutes les cartes
// rajouter carte en copian le modele

let cardList = [
    {"name":"classique","rarity":"common","link":"canard-diabolique.png","family":"famille"},
    {"name":"vert","rarity":"common","link":"canard-diabolique.png","family":"famille"},
    {"name":"bleu","rarity":"common","link":"canard-diabolique.png","family":"famille"},
    {"name":"casque","rarity":"rare","link":"canard-diabolique.png","family":"famille"},
    {"name":"cool","rarity":"epic","link":"canard-fantome.png","family":"famille"},
    {"name":"orgeuil","rarity":"legendary","link":"canard-diabolique.png","family":"famille"}
];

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

let famille = new Array;
let afd = new Array;
let ares = new Array;
let fzs = new Array;
cardList.forEach(element => {
    if(element.family==="famille"){famille.push(element)}
    else if(element.family==="aea"){afd.push(element)}
    else if(element.family==="ds"){ares.push(element)}
    else if(element.family==="ls"){fzs.push(element)}
});

let canOpenBooster = 1;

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
    collection = sort(collection)
    window.localStorage.setItem("collection",JSON.stringify(collection))
    collection = JSON.parse(window.localStorage.getItem("collection"))
    return pack
}


let collection=[];
if(window.localStorage.getItem("collection")){collection =JSON.parse(window.localStorage.getItem("collection"))}
else {collection = []}


/**
*ajoute le pack a la collection
* @param {*}
*/
let addToCollection = (newcards)=>{
    newcards.forEach(x=>{
        if (collection.find(y=>y.name===x.name)){collection.find(y=>y.name===x.name).nbr+=1}
        else{collection.push({"name":x.name,"rarity":x.rarity,"link":x.link,"family":x.family,"nbr":1})}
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