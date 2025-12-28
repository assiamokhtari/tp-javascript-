function exercice8() {
    let user = {
        nom: prompt("Nom"),
        age: Number(prompt("Âge")),
        hobbies: prompt("Hobbies")
    };

    let json = JSON.stringify(user);
    console.log("JSON envoyé :", json);

    let received = JSON.parse(json);
    console.log("JSON reçu :", received);
}
