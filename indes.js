let user = {
  nom: prompt("Nom"),
  age: Number(prompt("Age")),
  hobbies: prompt("Hobbies")
};

let json = JSON.stringify(user);
console.log(json);

let recu = JSON.parse(json);
console.log(recu.nom, recu.age, recu.hobbies);

