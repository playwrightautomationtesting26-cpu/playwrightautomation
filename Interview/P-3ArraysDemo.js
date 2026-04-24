/* Where are the push, pop, slice, shift, and unshift methods used when accessing array elements? */

// Array example and opeartions 

//Define an array
const friits  = ['Apple','Banana','Cherry','Date'];

//Access elements by index
console.log(friits[0]);   //Apple
console.log(friits[2]);  //Cherry

//Add an elements to the end of an array
friits.push('Elderberry');
console.log(friits); // ['Apple','Banana','Cherry','Date','Elderberry'];

//Remove the last element from the array
const lastFruit = friits.pop();
console.log(lastFruit); // Elderberry
console.log(friits); // ['Apple','Banana','Cherry','Date'];


//Add an elements to the begining of an array
friits.unshift('Fig');
console.log(friits); // ['Fig','Apple','Banana','Cherry','Date'];


//Remove the first element from the array
const firstFruit = friits.shift();
console.log(firstFruit); // Fig
console.log(friits); // ['Apple','Banana','Cherry','Date'];


//find the index of an element
const index = friits.indexOf('Cherry');
console.log(index); // 2

const friitsNew  = ['Apple','Banana','Cherry','Date'];
console.log(friitsNew.slice(1)); // [ 'Banana', 'Cherry', 'Date' ]
console.log(friitsNew.slice(2)); // [ 'Cherry', 'Date' ]
 
//Remove an element by index
const removeFruit = friits.splice(index, 1);
console.log(removeFruit); // Cherry
console.log(friits); // ['Apple','Banana', 'Date'];

//Iterate over the array
friits.forEach((friit,index) =>{
    console.log(`${index} : ${friit}`)
});

//Output:
// 0: Apple
// 1: Banana
// 2: Cherry
// 3: Date