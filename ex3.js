function exercice3() {
    let n = Number(prompt("Entrez un nombre"));
    for (let i = 1; i <= 10; i++) {
        let r = n * i;
        if (r % 2 !== 0) continue;
        console.log(`${n} x ${i} = ${r}`);
    }
}
