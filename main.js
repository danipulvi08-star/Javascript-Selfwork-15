// Conta da quante cifre è formato un numero intero positivo (massimo 9999)
function contaCifre(numero) {
  if (numero > 9999) {
    return "Numero troppo grande";
  } else if (numero < 10) {
    return "1 cifra";
  } else if (numero < 100) {
    return "2 cifre";
  } else if (numero < 1000) {
    return "3 cifre";
  } else {
    return "4 cifre";
  }
}

// Prove con gli esempi della traccia e altri valori
console.log(contaCifre(9));      // 1 cifra
console.log(contaCifre(99));     // 2 cifre
console.log(contaCifre(456));    // 3 cifre
console.log(contaCifre(9999));   // 4 cifre
console.log(contaCifre(12000));  // Numero troppo grande