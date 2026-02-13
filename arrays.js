const laender = ["Thailand", "Schweiz", "Italien"];
console.log("Original:",laender); 

const landInfo = {
    land: "Thailand",
    anzahlFarben: 3,
    koenigreich: true
};
laender.push(landInfo);
console.log("Nach Push:", laender);

laender.shift();
console.log("Nach Shift (Anfang weg):", laender);
laender.pop(); 
console.log("Nach Pop (Ende weg):", laender); 