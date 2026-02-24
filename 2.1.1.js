// 1. Declare três variáveis: uma string, um número e um booleano. Exiba seus valores e tipos no console.
let pais = "Brasil";
let ano = 2002;
let isDataValid = true;

console.log(pais, typeof pais)
console.log(ano, typeof ano)
console.log(isDataValid, typeof isDataValid)

// 2. Converta um número em uma string e exiba o resultado e seu tipo.
let numero = 42;
let numeroConvertido = numero.toString(); 

console.log(numeroConvertido);
console.log("Tipo:", typeof numeroConvertido);

// 3. Converta uma string numérica em um número e exiba o resultado e seu tipo.
let textoNumerico = "150"; 
let stringConvertido = Number(textoNumerico); 

console.log(stringConvertido);
console.log("Tipo:", typeof stringConvertido);
