function exercice5() {
    let notes = [];
    for (let i = 0; i < 5; i++) {
        let n = Number(prompt(`Entrez la note ${i + 1}`));
        if (n >= 0) notes.push(n);
        else console.log("Note négative ignorée");
    }

    const moyenne = (tab) => {
        let somme = 0;
        for (let n of tab) somme += n;
        return somme / tab.length;
    };

    console.log("Moyenne =", moyenne(notes));
}
