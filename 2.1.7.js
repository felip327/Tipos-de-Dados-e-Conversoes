// 16. Converta as strings `"123"`, `"123.45"`, `""`, `"abc"` e `"0"` para números e exiba os resultados.
let string123 = "123";
let string123_45 = "123.45";
let emptyString = "";
let stringABC = "abc";
let stringZero = "0";

console.log("String '123' convertida para número:", Number(string123), typeof Number(string123));
console.log("String '123.45' convertida para número:", Number(string123_45), typeof Number(string123_45));
console.log("String vazia convertida para número:", Number(emptyString), typeof Number(emptyString));
console.log("String 'abc' convertida para número:", Number(stringABC), typeof Number(stringABC));
console.log("String '0' convertida para número:", Number(stringZero), typeof Number(stringZero));

// 17. Use a função `parseInt` e `parseFloat` para converter strings e explique as diferenças.
let parseIntValue = parseInt("123.45");
let parseFloatValue = parseFloat("123.45");
console.log("parseInt('123.45'):", parseIntValue, typeof parseIntValue);
console.log("parseFloat('123.45'):", parseFloatValue, typeof parseFloatValue);