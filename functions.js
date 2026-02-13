function obstBestellung(sorte, anzahl) {
   console.log("Bestellung: " + anzahl + " Stück " + sorte);
}

obstBestellung("Aepfel", 5); 
obstBestellung("Banane", 13);
obstBestellung("Birnen", 33);



function umrechnenInFahrenheit(celsius) {

    const fahrenheit = celsius * 1.8 + 32;
    console.log(celsius + "C entspricht " + fahrenheit + "F"); 
}
umrechnenInFahrenheit(0);   
umrechnenInFahrenheit(30);
umrechnenInFahrenheit(37); 



const berechneModulo = (a, b) => {
    const rest = a % b;
    console.log("Der Rest von " + a + " geteilt durch " + b + " ist: " + rest);
};

berechneModulo(10, 3); 
berechneModulo(20, 5);
