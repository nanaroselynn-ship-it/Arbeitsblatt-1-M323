const person = {
    vorname: "Nana",
    alter: 27,
    raucher: true
};
console.log(person.vorname);
console.log(person.alter);
console.log(person.raucher);

const auto = {
    marke: "Renault",
    baujahr: 2017,
    manuell: false,
    besitzer: {
        strasse: "Blumenweg",
        hausnummer: 13,
        plz: 3063,
        stadt: "Bern"
    }
};

console.log(auto.marke);
console.log(auto.baujahr)
console.log(auto.manuell)
console.log(auto.besitzer.strasse)
console.log(auto.besitzer.hausnummer)
console.log(auto.besitzer.plz)
console.log(auto.besitzer.stadt)