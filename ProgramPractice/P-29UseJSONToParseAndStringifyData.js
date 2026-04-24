/*
43. Use JSON to parse and stringify data in JavaScript?
The code defines a JSON string jsonData containing a name. It uses JSON.parse() to convert the JSON string into a JavaScript object, storing it in parsedData.
 Finally, it logs the value of the name property from the object, which outputs "Geeks" to the console.
*/

let jsonData = '{"name": "Geeks"}';
let parsedData = JSON.parse(jsonData);
console.log(parsedData);
console.log(parsedData.name);