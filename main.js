function lancio (giocatore, tiri){
    
    let risultati = [];

    for (let i = 0; i < tiri; i++) {
        let dado = Math.floor(Math.random() * (6 + 1 - 1) + 1);

        risultati.push(dado);
        
        
    }

    let punteggio = 0;
    for (let i = 0; i < risultati.length; i++) {
        punteggio += risultati[i];
    }
        
    return punteggio;
    

}

let tiri = Number(prompt(`Inserisci numero tiri per ciascun giocatore`));


let punteggio1 = lancio ("Giocatore 1", tiri);
console.log(punteggio1);

let punteggio2 = lancio ("Giocatore 2", tiri);
console.log(punteggio2);

if (punteggio1 > punteggio2) {
    console.log(`The winner is Giocatore 1`);
    
} else {
    console.log(`The winner is Giocatore 2`);
    
}

