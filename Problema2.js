//Implementa una función que reciba dos números y muestre:
//• Suma
//• Resta
//• Multiplicación
//• División

const readline = require('readline');

function operaciones(num1, num2) {
  console.log("\nOperaciones matematicas");
  console.log(`Numero 1: ${num1}`);
  console.log(`Numero 2: ${num2}`);
  console.log(`Suma:              ${num1 + num2}`);
  console.log(`Resta:             ${num1 - num2}`);
  console.log(`Multiplicacion:    ${num1 * num2}`);

  if (num2 !== 0) {
    console.log(`Division:          ${num1 / num2}`);
  } else {
    console.log("Division: No es posible dividir entre 0");
  }
}

function preguntar(rl, texto) {
  return new Promise((resolve) => rl.question(texto, (resp) => resolve(resp)));
}

(async () => {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  let num1, num2;

  while (true) {
    const r1 = await preguntar(rl, "Ingrese el primer numero: ");
  
    num1 = Number(String(r1).trim().replace(",", "."));
    if (!Number.isNaN(num1)) break;
    console.log("Valor no valido. Intente nuevamente (ej: 12 o 3.5).");
  }

  while (true) {
    const r2 = await preguntar(rl, "Ingrese el segundo numero: ");
    num2 = Number(String(r2).trim().replace(",", "."));
    if (!Number.isNaN(num2)) break;
    console.log("Valor no valido. Intente nuevamente");
  }

  operaciones(num1, num2);
  rl.close();
})();