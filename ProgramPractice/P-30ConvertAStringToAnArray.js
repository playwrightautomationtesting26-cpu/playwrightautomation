/*
44. Convert a string to an array of words in JavaScript?
This code defines a string sentence containing "Geeks For Geeks". 
The split() method divides the string into individual words using spaces as separators then creating an array called "wordsArray" . 
The resulting array, which contains ["Geeks", "For", "Geeks"], is an output.
*/
let sentence = "Geeks For Geeks";
let wordsArray = sentence.split(" ");
console.log(wordsArray);

/*
45. Write a switch statement code in JavaScript?
This code defines a variable course with the value "javascript". 
The switch statement checks the value of course. 
If it matches "javascript", it prints "This is a javascript course" to the console. 
If it does not match, the default case prints "Not a javascript course" .
*/

let course = "javascript";
switch (course) {
    case "javascript":
        console.log("This is a javascript course");
        break;
    default:
        console.log("Not a javascript course");
}