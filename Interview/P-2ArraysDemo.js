const { compileFunction } = require("vm");

let fruits = ['Banana', 'Orange', 'Apple', 'Mango'];
console.log(fruits.length)

//toString() & join()

console.log(fruits.toString()); // Banana,Orange,Apple,Mango

console.log(fruits.join(" * "));  // Banana * Orange * Apple * Mango