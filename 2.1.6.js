// 15. Converta os valores true, false, null, undefined e um objeto vazio {} para string e exiba os resultados.
let trueValue = true;
let falseValue = false;
let nullValue = null;
let undefinedValue = undefined;
let emptyObject = {};

console.log("true convertido para string:", String(trueValue), typeof String(trueValue));
console.log("false convertido para string:", String(falseValue), typeof String(falseValue));
console.log("null convertido para string:", String(nullValue), typeof String(nullValue));
console.log("undefined convertido para string:", String(undefinedValue), typeof String(undefinedValue));
console.log("objeto vazio convertido para string:", String(emptyObject), typeof String(emptyObject));