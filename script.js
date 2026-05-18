fetch('https://fakestoreapi.com/products')
    .then(response => response.json())
    .then(data => {
    
        console.log(data)
        afficheArticle(data)
    
    });


//role: recupérer les articles a vendre et les afficher dans le DOM
//parametre: tableau article
//return: rien elle affiche

function afficheArticle(tableauArticle) {

    tableauArticle.forEach(article => {

        let articleCard = `
        
        <div class="flex w-30 flex space-between align-center card">
        
        
            <img class="w-30" src="${article.image}" alt="">

            <div class="flex space-between w-40 ">

            

                 <div class="">

                <h3>${article.title}</h3>

                <p>${article.category}</p>
                <p>${afficheNote(article.rating.rate)}</p>

                </div>


            

            </div>
        
            <p class="bg-prix w-20 white text-center">${article.price}€</p>

        </div>`

        document.querySelector("#articleContainer").innerHTML += articleCard;

    });

}


//role: transformer la note en chaine de caractère etoiles
//parametre: la note
//return: chaine de caractère étoiles

function afficheNote(note){


    //j'arrondi a l'entier supp
    let maNote = Math.ceil(note)

    //changer ma note en nombre d'étoiles sur 5
    let etoiles = "";

    for(let i=1; i<=maNote; i++){
        etoiles += "★"
    }

    for(let i=note+1;i<=5 ; i++){
        etoiles += "✩"
    }
    
    return etoiles
    
}

function noteEtoile(note){
    
    //j'arrondi a l'entier supp
    let maNote = Math.ceil(note)
    return "★".repeat(maNote)+"✩".repeat(5-maNote)
}


