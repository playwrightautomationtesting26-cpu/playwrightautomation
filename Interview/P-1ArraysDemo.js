//let cars = ['Saab', 'Volvo', 'BMW'];

const { firefox } = require("@playwright/test");

let cars = new Array ('Saab', 'Volvo', 'BMW');

console.log(cars);
console.log(cars[2]);  // Accessing the element

cars[0] ='Opel';  // Change the value
console.log(cars);

// We can have different types of varibles  in the same Array

let myArray = [100, 'welcome', 10.15, true];
console.log(myArray);

// can have object of array
let person_1 =
{
    name: 'Amit',
    age: 35
}

let person_2 =
{
    name: 'Amitava',
    age: 33
}

let personArray = [person_1, person_2];
console.log(personArray);

//
let fruits = ['Banana', 'Orange', 'Apple', 'Mango'];
console.log(fruits.length)

// looping elements from array
// for(let i=0; i<=fruits.length-1; i++)
// {
//   console.log(fruits[i]);
// }

// looping elements from array using for / of loop
for(ele of fruits)
{
    console.log(ele)
}