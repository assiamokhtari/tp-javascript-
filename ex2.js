
function exercice2() {
    let mdp;
    while (true) {
        mdp = prompt("Entrez un mot de passe (exit pour quitter)");
        if (mdp === "exit") break;

        if (mdp.length < 8) alert("Mot de passe faible");
        else if (mdp.length <= 12) alert("Mot de passe moyen");
        else alert("Mot de passe fort");
    }
}
