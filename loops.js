for (let i = 0; i <= 10; i++) {
    console.log(i);
}

while (true) {
 let zahl = Math.floor(Math.random() * 10) + 1;
    console.log("Diced Zahl:", zahl);

    if (zahl < 8) {
      console.log("Wenn Zahl grüsser ist als 8 dann Abbrechen!");
      break;
    }
}

const namen = ["Nana", "Thivya", "Leo", "Anja", "Kathy"];
for (let i = 0; i < namen.length; i++) {
    console.log("Namen an Position " + i + ": " + namen[i]);
}