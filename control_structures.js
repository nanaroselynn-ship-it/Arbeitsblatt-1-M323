const randomZahl = Math.random();
console.log("Zahl ist:", randomZahl);

if (randomZahl > 0.5) {
    console.log("Grösser als 0.5");
}
else if (randomZahl > 0.25) {
    console.log("Grösser als 0.25");
}
else {
   console.log("Kleiner oder gleich 0.25");
}

const zahl = Math.floor(Math.random() * 5);
console.log("Diced Zahl:", zahl);

switch (zahl) {
    case 1:
        console.log("Der Wert der Zahl ist exakt 1");
        break;
        case 3:
            console.log("Der Wert der Zahl ist exakt 3");
            break;
            default:
                console.log("Der Wert der Zahl ist weder 1 noch 3"); 
}
