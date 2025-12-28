function exercice6() {
    let produits = [
        { nom: "PC", prix: 6000, quantite: 5 },
        { nom: "Souris", prix: 150, quantite: 10 }
    ];

    function afficherProduits() {
        for (let p of produits) {
            console.log(p);
        }
    }

    function vendreProduit(nom, qte) {
        for (let p of produits) {
            if (p.nom === nom) {
                if (p.quantite >= qte) p.quantite -= qte;
                else console.log("Stock insuffisant");
            }
        }
    }

    afficherProduits();
    vendreProduit("PC", 2);
    afficherProduits();
}
