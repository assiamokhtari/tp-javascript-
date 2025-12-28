function exercice4() {
    let notes = [10, 15, 8, 18, 12];

    for (let note of notes) {
        if (note < 10) {
            console.log("Note inférieure à 10 détectée");
            break;
        }
    }

    console.log("Croissant :", [...notes].sort((a, b) => a - b));
    console.log("Décroissant :", [...notes].sort((a, b) => b - a));
}
