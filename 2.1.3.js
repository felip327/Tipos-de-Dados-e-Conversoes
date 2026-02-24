// 7. Liste os tipos primitivos do JavaScript em um array e exiba seus valores usando `console.log()`.
let primitivos = ["Boolean", "Number", "BigInt", "String", "Symbol", "undefined", "null"];

console.log("Tipos:", primitivos);

// 8. Declare uma variável para cada tipo primitivo e exiba seus valores.
let primBool = false;
let primNum = 9e3; 
let primBigInt = 10n;
let primString = `Número é ${primNum}`; 
let primUndef = undefined;
let primNull = null;
let primSymbol = Symbol();

console.log(primBool, primNum, primBigInt, primString, primUndef, primNull, primSymbol);

// 9. Verifique se uma variável contém um valor do tipo `Symbol` usando `typeof`.
let meuSimbolo = Symbol("");

// Verificando se uma variável está sendo interpretada como símbolo
if (typeof meuSimbolo === "symbol") {
  console.log("É um símbolo!");
}
console.log(meuSimbolo)