/*
41. Use the map function on an array in JavaScript?
The given creates an array called "numbers" containing the values 5, 6 and 7.
 It then uses the map function to create a new array "and", where each number is multiplied by 2. 
Then, it prints the new array, which outputs [10, 12, 14] to the console.
*/

let numbers = [5, 6, 7];
let ans = numbers.map(function (num) {
    return num * 2;
});
console.log(ans);

/*
42. Write a Program to create a simple class in JavaScript?
This code defines a class called "Animals" with a constructor that initializes the animal's name. 
The speak method prints a message including the animal's name and a generic noise. A new instance of Animals,
 named dog, is created, and its speak method is called, so the output is "Dog makes a noise."
*/

class Animals {
    constructor(name) {
        this.name = name;
    }
    speak() {
        console.log(`${this.name} makes a noise`);
    }
}
let dog = new Animals("Dog");
dog.speak();