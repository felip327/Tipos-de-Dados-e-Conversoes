// 18. Converta os valores 0, 1, "", "Hello", null, undefined, {} e [] para booleanos e exiba os resultados.
let zeroValue = 0;
let oneValue = 1;
let emptyString = "";
let helloString = "Hello";
let nullValue = null;
let undefinedValue = undefined;
let emptyObject = {};
let emptyArray = [];
console.log("0 convertido para booleano:", Boolean(zeroValue), typeof Boolean(zeroValue));
console.log("1 convertido para booleano:", Boolean(oneValue), typeof Boolean(oneValue));
console.log("String vazia convertida para booleano:", Boolean(emptyString), typeof Boolean(emptyString));
console.log("String 'Hello' convertida para booleano:", Boolean(helloString), typeof Boolean(helloString));
console.log("null convertido para booleano:", Boolean(nullValue), typeof Boolean(nullValue));
console.log("undefined convertido para booleano:", Boolean(undefinedValue), typeof Boolean(undefinedValue));
console.log("objeto vazio convertido para booleano:", Boolean(emptyObject), typeof Boolean(emptyObject));
console.log("array vazio convertido para booleano:", Boolean(emptyArray), typeof Boolean(emptyArray));