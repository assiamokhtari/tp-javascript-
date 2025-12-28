function exercice1() {
    let montant = Number(prompt("Entrez le montant de vos achats"));
    let reduction = 0;

    if (montant < 200) reduction = 0.05;
    else if (montant <= 500) reduction = 0.10;
    else reduction = 0.20;

    let remise = montant * reduction;
    let total = montant - remise;

    console.log(`Pour un montant de ${montant}Dh, votre réduction est de ${remise}Dh et le total est ${total}Dh.`);
}
