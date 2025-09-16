//Crea una función que simule el lanzamiento de dos dados (valores entre 1 y 6) y muestre el total.

function lanzarDados() {
  let dado1 = Math.floor(Math.random() * 6) + 1;
  let dado2 = Math.floor(Math.random() * 6) + 1;
  let total = dado1 + dado2;

  console.log("Lanzamento de dados ");
  console.log(`Dado 1: ${dado1}`);
  console.log(`Dado 2: ${dado2}`);
  console.log(`Total: ${total}`);
}
lanzarDados();